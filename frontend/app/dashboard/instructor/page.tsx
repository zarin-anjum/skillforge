'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import StatCard from '@/components/dashboard/StatCard';
import { LayoutDashboard, BookOpen, BarChart3, User, Sparkles, DollarSign, Users, Star } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import type { InstructorAnalytics } from '@/types';
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';

const NAV = [
  { label: 'Overview', href: '/dashboard/instructor', icon: LayoutDashboard },
  { label: 'My Courses', href: '/dashboard/instructor/courses', icon: BookOpen },
  { label: 'AI Generator', href: '/dashboard/instructor/courses', icon: Sparkles },
  { label: 'Analytics', href: '/dashboard/instructor/analytics', icon: BarChart3 },
  { label: 'Profile', href: '/dashboard/instructor/profile', icon: User },
];

export default function InstructorDashboard() {
  const { data } = useQuery<InstructorAnalytics>({
    queryKey: ['analytics', 'instructor'],
    queryFn: () => api.get('/analytics/instructor').then(r => r.data),
  });

  const chartData = data?.enrollmentsByMonth.map(m => ({
    month: m._id,
    enrollments: m.count,
  })) || [];

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="instructor" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Instructor Dashboard</h1>
            <p className="mt-1" style={{ color: 'rgb(var(--color-text-muted))' }}>Your courses and student analytics</p>
          </div>
          <Link href="/dashboard/instructor/courses" className="btn-primary">
            <Sparkles className="w-4 h-4" /> New Course
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatCard title="Total Courses" value={data?.totalCourses ?? '—'} icon={BookOpen} color="rgb(var(--color-primary))" bg="rgb(var(--color-primary) / 0.1)" />
          <StatCard title="Total Enrollments" value={data?.totalEnrollments ?? '—'} icon={Users} color="#06b6d4" bg="rgba(6,182,212,0.1)" />
          <StatCard title="Total Revenue" value={data ? formatPrice(data.totalRevenue) : '—'} icon={DollarSign} color="#10b981" bg="rgba(16,185,129,0.1)" />
          <StatCard title="Total Reviews" value={data?.totalReviews ?? '—'} icon={Star} color="#f59e0b" bg="rgba(245,158,11,0.1)" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="card p-6">
            <h2 className="font-bold mb-5">Enrollments Over Time</h2>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="enrollments" stroke="rgb(var(--color-primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card p-6">
            <h2 className="font-bold mb-5">Course Performance</h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data?.courses.slice(0, 5).map(c => ({ name: c.title.slice(0, 20) + '…', enrollments: c.totalEnrollments, rating: c.rating })) || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="enrollments" fill="rgb(var(--color-primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Course table */}
        <div className="card p-6">
          <h2 className="font-bold mb-5">Your Courses</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b" style={{ borderColor: 'rgb(var(--color-border))' }}>
                  {['Course', 'Status', 'Enrollments', 'Rating', 'Revenue'].map(h => (
                    <th key={h} className="text-left py-2 pr-4 font-semibold text-xs" style={{ color: 'rgb(var(--color-text-muted))' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data?.courses.map(c => (
                  <tr key={c._id} className="border-b" style={{ borderColor: 'rgb(var(--color-border))' }}>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <img src={c.thumbnail} alt="" className="w-8 h-6 rounded object-cover" />
                        <span className="font-medium truncate max-w-40">{c.title}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${c.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 pr-4">{c.totalEnrollments}</td>
                    <td className="py-3 pr-4">⭐ {c.rating}</td>
                    <td className="py-3">{formatPrice(c.price * c.totalEnrollments)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
