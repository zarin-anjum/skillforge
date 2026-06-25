import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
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
  enrolledCourses: mongoose.Types.ObjectId[];
  wishlist: mongoose.Types.ObjectId[];
  totalSpent: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    clerkId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String, required: true },
    avatar: { type: String, default: '' },
    role: { type: String, enum: ['student', 'instructor', 'admin'], default: 'student' },
    bio: { type: String, default: '', maxlength: 500 },
    skills: [{ type: String }],
    learningGoals: [{ type: String }],
    website: { type: String, default: '' },
    socialLinks: [{ platform: String, url: String }],
    enrolledCourses: [{ type: Schema.Types.ObjectId, ref: 'Course' }],
    wishlist: [{ type: Schema.Types.ObjectId, ref: 'Course' }],
    totalSpent: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', userSchema);
