import { Router, Request, Response } from 'express';
import User from '../models/User';
import { requireAuth, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

router.post('/sync', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { email, name, avatar } = req.body;
    const user = await User.findOneAndUpdate(
      { clerkId: req.userId },
      { $setOnInsert: { clerkId: req.userId, email, name, avatar, role: 'student' } },
      { new: true, upsert: true }
    );
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Failed to sync user' });
  }
});

router.get('/me', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findOne({ clerkId: req.userId }).lean();
    if (!user) { res.status(404).json({ error: 'User not found' }); return; }
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

router.patch('/me', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const allowed = ['name', 'bio', 'skills', 'learningGoals', 'website', 'socialLinks'];
    const updates: Record<string, unknown> = {};
    for (const key of allowed) {
      if (key in req.body) updates[key] = req.body[key];
    }
    const user = await User.findOneAndUpdate({ clerkId: req.userId }, updates, { new: true });
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

router.get('/', requireAuth, requireRole('admin'), async (_req: Request, res: Response) => {
  try {
    const users = await User.find().sort('-createdAt').lean();
    res.json(users);
  } catch {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

router.patch('/:id/role', requireAuth, requireRole('admin'), async (req: Request, res: Response) => {
  try {
    const { role } = req.body;
    if (!['student', 'instructor', 'admin'].includes(role)) {
      res.status(400).json({ error: 'Invalid role' }); return;
    }
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Failed to update role' });
  }
});

export default router;
