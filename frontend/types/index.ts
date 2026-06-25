// ── Course ────────────────────────────────────────────────────────────────────
export interface Instructor {
  clerkId: string;
  name: string;
  avatar: string;
  bio: string;
}

export interface Lesson {
  title: string;
  duration: number;
  preview: boolean;
}

export interface CurriculumSection {
  section: string;
  lessons: Lesson[];
}

export interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  images: string[];
  instructor: Instructor;
  category: string;
  tags: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
  language: string;
  price: number;
  originalPrice: number;
  isFree: boolean;
  duration: number;
  totalLessons: number;
  curriculum: CurriculumSection[];
  rating: number;
  totalRatings: number;
  totalEnrollments: number;
  requirements: string[];
  outcomes: string[];
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  aiGenerated: boolean;
  createdAt: string;
  updatedAt: string;
}

// ── Review ────────────────────────────────────────────────────────────────────
export interface Review {
  _id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  courseId: string;
  rating: number;
  comment: string;
  helpful: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

// ── User ──────────────────────────────────────────────────────────────────────
export interface User {
  _id: string;
  clerkId: string;
  email: string;
  name: string;
  avatar: string;
  role: 'student' | 'instructor' | 'admin';
  bio: string;
  skills: string[];
  learningGoals: string[];
  website: string;
  socialLinks: { platform: string; url: string }[];
  enrolledCourses: string[];
  totalSpent: number;
  isActive: boolean;
  createdAt: string;
}

// ── Enrollment ────────────────────────────────────────────────────────────────
export interface Enrollment {
  _id: string;
  userId: string;
  courseId: Course | string;
  enrolledAt: string;
  completedAt?: string;
  progress: number;
  lastAccessedAt: string;
  status: 'active' | 'completed' | 'paused';
}

// ── API Responses ─────────────────────────────────────────────────────────────
export interface PaginatedCourses {
  courses: Course[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CourseDetail {
  course: Course;
  reviews: Review[];
  related: Course[];
}

// ── AI Features ───────────────────────────────────────────────────────────────
export interface GeneratedCourseContent {
  description: string;
  shortDescription: string;
  requirements: string[];
  outcomes: string[];
  tags: string[];
  curriculum: CurriculumSection[];
}

export interface LearningPathPhase {
  phase: number;
  title: string;
  duration: string;
  description: string;
  recommendedCourseIds: string[];
  skills: string[];
}

export interface LearningPath {
  pathTitle: string;
  summary: string;
  estimatedWeeks: number;
  phases: LearningPathPhase[];
  milestones: string[];
  careerOutcomes: string[];
  weeklyPlan: string;
  availableCourses: Course[];
}

// ── Analytics ─────────────────────────────────────────────────────────────────
export interface AdminAnalytics {
  totalCourses: number;
  totalUsers: number;
  totalEnrollments: number;
  totalReviews: number;
  recentEnrollments: unknown[];
  coursesByCategory: { _id: string; count: number }[];
  enrollmentsByMonth: { _id: string; count: number }[];
}

export interface InstructorAnalytics {
  totalCourses: number;
  totalEnrollments: number;
  totalReviews: number;
  totalRevenue: number;
  enrollmentsByMonth: { _id: string; count: number }[];
  courses: Course[];
}

// ── Filter ────────────────────────────────────────────────────────────────────
export interface CourseFilters {
  search?: string;
  category?: string;
  level?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  sort?: string;
  page?: number;
  limit?: number;
}
