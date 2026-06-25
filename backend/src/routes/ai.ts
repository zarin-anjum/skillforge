import { Router } from 'express';
import { generateCourseContent, generateLearningPath } from '../controllers/aiController';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();

// AI Feature 1: Generate course description & curriculum (instructor only)
router.post('/generate-course', requireAuth, requireRole('instructor', 'admin'), generateCourseContent);

// AI Feature 2: Generate personalized learning path (any authenticated user)
router.post('/learning-path', requireAuth, generateLearningPath);

export default router;
