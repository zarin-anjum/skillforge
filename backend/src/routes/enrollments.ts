import { Router, Response } from 'express';
import Enrollment from '../models/Enrollment';
import Course from '../models/Course';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

// Enroll in a course
router.post('/', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { courseId } = req.body;
    const existing = await Enrollment.findOne({ userId: req.userId, courseId });
    if (existing) { res.status(409).json({ error: 'Already enrolled' }); return; }

    const enrollment = await Enrollment.create({ userId: req.userId, courseId });
    await Course.findByIdAndUpdate(courseId, { $inc: { totalEnrollments: 1 } });
    res.status(201).json(enrollment);
  } catch {
    res.status(500).json({ error: 'Failed to enroll' });
  }
});

// Get my enrollments
router.get('/mine', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const enrollments = await Enrollment.find({ userId: req.userId })
      .populate('courseId')
      .sort('-enrolledAt')
      .lean();
    res.json(enrollments);
  } catch {
    res.status(500).json({ error: 'Failed to fetch enrollments' });
  }
});

// Update progress
router.patch('/:courseId/progress', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { progress } = req.body;
    const enrollment = await Enrollment.findOneAndUpdate(
      { userId: req.userId, courseId: req.params.courseId },
      {
        progress,
        lastAccessedAt: new Date(),
        ...(progress >= 100 ? { status: 'completed', completedAt: new Date() } : {}),
      },
      { new: true }
    );
    if (!enrollment) { res.status(404).json({ error: 'Enrollment not found' }); return; }
    res.json(enrollment);
  } catch {
    res.status(500).json({ error: 'Failed to update progress' });
  }
});

// Check if enrolled
router.get('/check/:courseId', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const enrollment = await Enrollment.findOne({ userId: req.userId, courseId: req.params.courseId }).lean();
    res.json({ enrolled: !!enrollment, enrollment });
  } catch {
    res.status(500).json({ error: 'Failed to check enrollment' });
  }
});

export default router;
