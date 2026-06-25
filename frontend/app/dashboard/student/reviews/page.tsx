'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { LayoutDashboard, BookOpen, Route, MessageSquare, User, Star } from 'lucide-react';
import type { Review } from '@/types';

const NAV = [
  { label: 'Overview', href: '/dashboard/student', icon: LayoutDashboard },
  { label: 'My Courses', href: '/dashboard/student/courses', icon: BookOpen },
  { label: 'Learning Path', href: '/dashboard/student/learning-path', icon: Route },
  { label: 'My Reviews', href: '/dashboard/student/reviews', icon: MessageSquare },
  { label: 'Profile', href: '/dashboard/student/profile', icon: User },
];

export default function StudentReviewsPage() {
  const { data: enrollments = [] } = useQuery({
    queryKey: ['enrollments', 'mine'],
    queryFn: () => api.get('/enrollments/mine').then(r => r.data),
  });

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="student" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">My Reviews</h1>
          <p className="mt-1" style={{ color: 'rgb(var(--color-text-muted))' }}>
            Reviews you have left on completed courses
          </p>
        </div>

        {enrollments.length === 0 ? (
          <div className="card p-12 text-center">
            <MessageSquare className="w-12 h-12 mx-auto mb-3" style={{ color: 'rgb(var(--color-border))' }} />
            <p style={{ color: 'rgb(var(--color-text-muted))' }}>
              Complete a course to leave a review.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 max-w-2xl">
            {enrollments
              .filter((e: any) => e.status === 'completed')
              .map((e: any) => {
                const course = e.courseId as any;
                return (
                  <div key={e._id} className="card p-6 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      {course?.thumbnail && (
                        <img src={course.thumbnail} alt="" className="w-14 h-10 rounded-lg object-cover shrink-0" />
                      )}
                      <div>
                        <p className="font-semibold text-sm">{course?.title || 'Course'}</p>
                        <p className="text-xs mt-0.5" style={{ color: 'rgb(var(--color-text-muted))' }}>
                          Completed · {e.progress}% progress
                        </p>
                      </div>
                    </div>

                    <div className="border-t pt-4" style={{ borderColor: 'rgb(var(--color-border))' }}>
                      <p className="text-sm font-medium mb-2">Rate this course</p>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(n => (
                          <Star key={n} className="w-6 h-6 cursor-pointer text-amber-400 hover:fill-amber-400 transition-colors" />
                        ))}
                      </div>
                      <textarea
                        className="input mt-3 resize-none"
                        rows={3}
                        placeholder="Share your experience with this course..."
                      />
                      <button className="btn-primary mt-3 text-sm py-2">Submit Review</button>
                    </div>
                  </div>
                );
              })}

            {enrollments.filter((e: any) => e.status === 'completed').length === 0 && (
              <div className="card p-12 text-center">
                <Star className="w-12 h-12 mx-auto mb-3" style={{ color: 'rgb(var(--color-border))' }} />
                <p style={{ color: 'rgb(var(--color-text-muted))' }}>
                  No completed courses yet. Finish a course to leave a review.
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
