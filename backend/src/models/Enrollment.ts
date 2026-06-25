import mongoose, { Document, Schema } from 'mongoose';

export interface IEnrollment extends Document {
  userId: string; 
  courseId: mongoose.Types.ObjectId;
  enrolledAt: Date;
  completedAt?: Date;
  progress: number; 
  lastAccessedAt: Date;
  status: 'active' | 'completed' | 'paused';
  certificate?: string;
}

const enrollmentSchema = new Schema<IEnrollment>(
  {
    userId: { type: String, required: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    enrolledAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    lastAccessedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['active', 'completed', 'paused'], default: 'active' },
    certificate: { type: String },
  },
  { timestamps: true }
);

enrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true });

export default mongoose.model<IEnrollment>('Enrollment', enrollmentSchema);
