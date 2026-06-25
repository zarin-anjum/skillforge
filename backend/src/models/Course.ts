import mongoose, { Document, Schema } from 'mongoose';

export interface ICourse extends Document {
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  images: string[];
  instructor: {
    clerkId: string;
    name: string;
    avatar: string;
    bio: string;
  };
  category: string;
  tags: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
  language: string;
  price: number;
  originalPrice: number;
  isFree: boolean;
  duration: number; 
  totalLessons: number;
  curriculum: {
    section: string;
    lessons: { title: string; duration: number; preview: boolean }[];
  }[];
  rating: number;
  totalRatings: number;
  totalEnrollments: number;
  requirements: string[];
  outcomes: string[];
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  aiGenerated: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const courseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true, trim: true, maxlength: 150 },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    shortDescription: { type: String, required: true, maxlength: 300 },
    thumbnail: { type: String, required: true },
    images: [{ type: String }],
    instructor: {
      clerkId: { type: String, required: true },
      name: { type: String, required: true },
      avatar: { type: String },
      bio: { type: String },
    },
    category: { type: String, required: true },
    tags: [{ type: String }],
    level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    language: { type: String, default: 'English' },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, default: 0 },
    isFree: { type: Boolean, default: false },
    duration: { type: Number, default: 0 },
    totalLessons: { type: Number, default: 0 },
    curriculum: [
      {
        section: String,
        lessons: [{ title: String, duration: Number, preview: Boolean }],
      },
    ],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalRatings: { type: Number, default: 0 },
    totalEnrollments: { type: Number, default: 0 },
    requirements: [{ type: String }],
    outcomes: [{ type: String }],
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
    featured: { type: Boolean, default: false },
    aiGenerated: { type: Boolean, default: false },
  },
  { timestamps: true }
);

courseSchema.index({ title: 'text', description: 'text', tags: 'text' });
courseSchema.index({ category: 1, status: 1, rating: -1 });
courseSchema.index({ 'instructor.clerkId': 1 });

export default mongoose.model<ICourse>('Course', courseSchema);
