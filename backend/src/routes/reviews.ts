import { Router, Request, Response } from 'express';
import Review from '../models/Review';
import Course from '../models/Course';
import { requireAuth, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

// Submit a review
router.post('/', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { courseId, rating, comment, userName, userAvatar } = req.body;
    const existing = await Review.findOne({ userId: req.userId, courseId });
    if (existing) { res.status(409).json({ error: 'Already reviewed this course' }); return; }

    const review = await Review.create({ userId: req.userId, userName, userAvatar, courseId, rating, comment });

    const allReviews = await Review.find({ courseId, status: 'approved' }).lean();
    const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await Course.findByIdAndUpdate(courseId, { rating: Math.round(avg * 10) / 10, totalRatings: allReviews.length });

    res.status(201).json(review);
  } catch {
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

// Get reviews for a course
router.get('/course/:courseId', async (req: Request, res: Response) => {
  try {
    const reviews = await Review.find({ courseId: req.params.courseId, status: 'approved' })
      .sort('-createdAt')
      .lean();
    res.json(reviews);
  } catch {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Admin: get all pending reviews
router.get('/pending', requireAuth, requireRole('admin'), async (_req, res: Response) => {
  try {
    const reviews = await Review.find({ status: 'pending' })
      .populate('courseId', 'title')
      .sort('-createdAt')
      .lean();
    res.json(reviews);
  } catch {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Admin: moderate review
router.patch('/:id/status', requireAuth, requireRole('admin'), async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const review = await Review.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(review);
  } catch {
    res.status(500).json({ error: 'Failed to update review' });
  }
});

export default router;
