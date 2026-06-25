'use client';
import { useUser } from '@clerk/nextjs';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import StatCard from '@/components/dashboard/StatCard';
import { BookOpen, CheckCircle2, Clock, Star, LayoutDashboard, User, Route, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import type { Enrollment } from '@/types';

const NAV = [
  { label: 'Overview', href: '/dashboard/student', icon: LayoutDashboard },
  { label: 'My Courses', href: '/dashboard/student/courses', icon: BookOpen },
  { label: 'Learning Path', href: '/dashboard/student/learning-path', icon: Route },
  { label: 'My Reviews', href: '/dashboard/student/reviews', icon: MessageSquare },
  { label: 'Profile', href: '/dashboard/student/profile', icon: User },
];

export default function StudentDashboard() {
  const { user } = useUser();

  const { data: enrollments = [] } = useQuery<Enrollment[]>({
    queryKey: ['enrollments', 'mine'],
    queryFn: () => api.get('/enrollments/mine').then(r => r.data),
  });

  const completed = enrollments.filter(e => e.status === 'completed').length;
  const inProgress = enrollments.filter(e => e.status === 'active').length;
  const avgProgress = enrollments.length
    ? Math.round(enrollments.reduce((s, e) => s + e.progress, 0) / enrollments.length)
    : 0;

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="student" />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Welcome back, {user?.firstName || 'Learner'} 👋</h1>
          <p className="mt-1" style={{ color: 'rgb(var(--color-text-muted))' }}>Here's your learning progress at a glance.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatCard title="Enrolled Courses" value={enrollments.length} icon={BookOpen} color="rgb(var(--color-primary))" bg="rgb(var(--color-primary) / 0.1)" />
          <StatCard title="Completed" value={completed} icon={CheckCircle2} color="#10b981" bg="rgba(16,185,129,0.1)" />
          <StatCard title="In Progress" value={inProgress} icon={Clock} color="rgb(var(--color-warm))" bg="rgb(var(--color-warm) / 0.1)" />
          <StatCard title="Avg Progress" value={`${avgProgress}%`} icon={Star} color="rgb(var(--color-accent))" bg="rgb(var(--color-accent) / 0.1)" />
        </div>

        {/* Recent enrollments */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold">My Courses</h2>
            <Link href="/courses" className="text-sm" style={{ color: 'rgb(var(--color-primary))' }}>Browse more →</Link>
          </div>
          {enrollments.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 mx-auto mb-3" style={{ color: 'rgb(var(--color-border))' }} />
              <p style={{ color: 'rgb(var(--color-text-muted))' }}>No courses yet. Start learning today!</p>
              <Link href="/courses" className="btn-primary mt-4 inline-flex">Browse Courses</Link>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {enrollments.slice(0, 5).map(e => {
                const course = e.courseId as any;
                return (
                  <div key={e._id} className="flex items-center gap-4 p-4 rounded-xl border" style={{ borderColor: 'rgb(var(--color-border))' }}>
                    {course?.thumbnail && <img src={course.thumbnail} alt="" className="w-14 h-10 rounded-lg object-cover shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{course?.title || 'Course'}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-1.5 rounded-full" style={{ background: 'rgb(var(--color-border))' }}>
                          <div className="h-full rounded-full" style={{ width: `${e.progress}%`, background: 'rgb(var(--color-primary))' }} />
                        </div>
                        <span className="text-xs shrink-0" style={{ color: 'rgb(var(--color-text-muted))' }}>{e.progress}%</span>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full shrink-0 ${e.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}`}>
                      {e.status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
