import { Request, Response } from 'express';
import Course from '../models/Course';
import Review from '../models/Review';
import { AuthRequest } from '../middleware/auth';

const generateSlug = (title: string): string =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') +
  '-' + Date.now().toString(36);

export const getCourses = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      search, category, level, minPrice, maxPrice,
      rating, sort = '-createdAt', page = 1, limit = 12,
      featured,
    } = req.query;

    const filter: Record<string, unknown> = { status: 'published' };

    if (search) {
      filter.$text = { $search: search as string };
    }
    if (category) filter.category = category;
    if (level) filter.level = level;
    if (featured === 'true') filter.featured = true;
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice) (filter.price as Record<string, number>).$gte = Number(minPrice);
      if (maxPrice) (filter.price as Record<string, number>).$lte = Number(maxPrice);
    }
    if (rating) filter.rating = { $gte: Number(rating) };

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(50, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [courses, total] = await Promise.all([
      Course.find(filter)
        .sort(sort as string)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Course.countDocuments(filter),
    ]);

    res.json({
      courses,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
};

export const getCourse = async (req: Request, res: Response): Promise<void> => {
  try {
    const course = await Course.findOne({
      $or: [{ _id: req.params.id }, { slug: req.params.id }],
      status: 'published',
    }).lean();

    if (!course) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }

    const reviews = await Review.find({ courseId: course._id, status: 'approved' })
      .sort('-createdAt')
      .limit(20)
      .lean();

    const related = await Course.find({
      category: course.category,
      status: 'published',
      _id: { $ne: course._id },
    })
      .limit(4)
      .lean();

    res.json({ course, reviews, related });
  } catch {
    res.status(500).json({ error: 'Failed to fetch course' });
  }
};

export const createCourse = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const slug = generateSlug(req.body.title);
    const course = await Course.create({
      ...req.body,
      slug,
      instructor: {
        ...req.body.instructor,
        clerkId: req.userId,
      },
      status: 'draft',
    });
    res.status(201).json(course);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to create course';
    res.status(400).json({ error: message });
  }
};

export const updateCourse = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }

    if (course.instructor.clerkId !== req.userId && req.userRole !== 'admin') {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }

    const updated = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.json(updated);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update course';
    res.status(400).json({ error: message });
  }
};

export const deleteCourse = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }
    if (course.instructor.clerkId !== req.userId && req.userRole !== 'admin') {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
    await course.deleteOne();
    res.json({ message: 'Course deleted' });
  } catch {
    res.status(500).json({ error: 'Failed to delete course' });
  }
};

export const getInstructorCourses = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const courses = await Course.find({ 'instructor.clerkId': req.userId }).sort('-createdAt').lean();
    res.json(courses);
  } catch {
    res.status(500).json({ error: 'Failed to fetch instructor courses' });
  }
};
