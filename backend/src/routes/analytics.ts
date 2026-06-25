import { Router, Response } from 'express';
import { requireAuth, requireRole, AuthRequest } from '../middleware/auth';
import Course from '../models/Course';
import User from '../models/User';
import Enrollment from '../models/Enrollment';
import Review from '../models/Review';

const router = Router();

// Admin: platform-wide analytics
router.get('/admin', requireAuth, requireRole('admin'), async (_req, res: Response) => {
  try {
    const [totalCourses, totalUsers, totalEnrollments, totalReviews,
      recentEnrollments, coursesByCategory, enrollmentsByMonth] = await Promise.all([
      Course.countDocuments({ status: 'published' }),
      User.countDocuments(),
      Enrollment.countDocuments(),
      Review.countDocuments({ status: 'approved' }),
      Enrollment.find().sort('-enrolledAt').limit(5).populate('courseId', 'title thumbnail').lean(),
      Course.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
      Enrollment.aggregate([
        { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$enrolledAt' } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } }, { $limit: 12 },
      ]),
    ]);
    res.json({ totalCourses, totalUsers, totalEnrollments, totalReviews, recentEnrollments, coursesByCategory, enrollmentsByMonth });
  } catch { res.status(500).json({ error: 'Analytics fetch failed' }); }
});

// Instructor: their course analytics
router.get('/instructor', requireAuth, requireRole('instructor', 'admin'), async (req: AuthRequest, res: Response) => {
  try {
    const courses = await Course.find({ 'instructor.clerkId': req.userId }).lean();
    const courseIds = courses.map(c => c._id);
    const [totalEnrollments, totalReviews, enrollmentsByMonth] = await Promise.all([
      Enrollment.countDocuments({ courseId: { $in: courseIds } }),
      Review.countDocuments({ courseId: { $in: courseIds }, status: 'approved' }),
      Enrollment.aggregate([
        { $match: { courseId: { $in: courseIds } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$enrolledAt' } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } }, { $limit: 6 },
      ]),
    ]);
    const totalRevenue = courses.reduce((s, c) => s + c.price * c.totalEnrollments, 0);
    res.json({ totalCourses: courses.length, totalEnrollments, totalReviews, totalRevenue, enrollmentsByMonth, courses });
  } catch { res.status(500).json({ error: 'Analytics fetch failed' }); }
});

export default router;
