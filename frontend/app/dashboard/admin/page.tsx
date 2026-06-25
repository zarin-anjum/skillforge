'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import StatCard from '@/components/dashboard/StatCard';
import { LayoutDashboard, Users, BookOpen, BarChart3, Star, Shield } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from 'recharts';
import type { AdminAnalytics } from '@/types';

const NAV = [
  { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
  { label: 'Users', href: '/dashboard/admin/users', icon: Users },
  { label: 'Courses', href: '/dashboard/admin/courses', icon: BookOpen },
  { label: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
  { label: 'Reviews', href: '/dashboard/admin/reviews', icon: Star },
  { label: 'Profile', href: '/dashboard/admin/profile', icon: Shield },
];

const PIE_COLORS = ['#4f46e5', '#06b6d4', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899', '#0ea5e9'];

export default function AdminDashboard() {
  const { data } = useQuery<AdminAnalytics>({
    queryKey: ['analytics', 'admin'],
    queryFn: () => api.get('/analytics/admin').then(r => r.data),
  });

  const enrollmentTrend = data?.enrollmentsByMonth.map(m => ({ month: m._id, count: m.count })) || [];
  const categoryData = data?.coursesByCategory.map(c => ({ name: c._id, value: c.count })) || [];

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="admin" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="mt-1" style={{ color: 'rgb(var(--color-text-muted))' }}>Platform-wide analytics and management</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatCard title="Total Courses" value={data?.totalCourses ?? '—'} icon={BookOpen} color="rgb(var(--color-primary))" bg="rgb(var(--color-primary) / 0.1)" />
          <StatCard title="Total Users" value={data?.totalUsers ?? '—'} icon={Users} color="#06b6d4" bg="rgba(6,182,212,0.1)" />
          <StatCard title="Total Enrollments" value={data?.totalEnrollments ?? '—'} icon={BarChart3} color="#10b981" bg="rgba(16,185,129,0.1)" />
          <StatCard title="Total Reviews" value={data?.totalReviews ?? '—'} icon={Star} color="#f59e0b" bg="rgba(245,158,11,0.1)" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Enrollment trend */}
          <div className="card p-6 lg:col-span-2">
            <h2 className="font-bold mb-5">Monthly Enrollments</h2>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={enrollmentTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="rgb(var(--color-primary))" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Courses by category pie */}
          <div className="card p-6">
            <h2 className="font-bold mb-5">Courses by Category</h2>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={false}>
                  {categoryData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend iconSize={10} wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar chart */}
        <div className="card p-6">
          <h2 className="font-bold mb-5">Enrollments by Category</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="value" fill="rgb(var(--color-accent))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
}
