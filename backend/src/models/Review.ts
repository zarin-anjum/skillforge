import mongoose, { Document, Schema } from 'mongoose';

export interface IReview extends Document {
  userId: string;
  userName: string;
  userAvatar: string;
  courseId: mongoose.Types.ObjectId;
  rating: number;
  comment: string;
  helpful: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
}

const reviewSchema = new Schema<IReview>(
  {
    userId: { type: String, required: true },
    userName: { type: String, required: true },
    userAvatar: { type: String },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, maxlength: 1000 },
    helpful: { type: Number, default: 0 },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'approved' },
  },
  { timestamps: true }
);

reviewSchema.index({ courseId: 1, status: 1 });
reviewSchema.index({ userId: 1, courseId: 1 }, { unique: true });

export default mongoose.model<IReview>('Review', reviewSchema);
