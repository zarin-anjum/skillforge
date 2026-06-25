import { Router } from 'express';
import {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  getInstructorCourses,
} from '../controllers/courseController';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();

router.get('/', getCourses);
router.get('/instructor/mine', requireAuth, requireRole('instructor', 'admin'), getInstructorCourses);
router.get('/:id', getCourse);
router.post('/', requireAuth, requireRole('instructor', 'admin'), createCourse);
router.patch('/:id', requireAuth, requireRole('instructor', 'admin'), updateCourse);
router.delete('/:id', requireAuth, requireRole('instructor', 'admin'), deleteCourse);

export default router;
