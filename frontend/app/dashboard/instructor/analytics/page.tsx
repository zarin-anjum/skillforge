'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { LayoutDashboard, BookOpen, BarChart3, User, Sparkles } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { InstructorAnalytics } from '@/types';
import { formatPrice } from '@/lib/utils';

const NAV = [
  { label: 'Overview', href: '/dashboard/instructor', icon: LayoutDashboard },
  { label: 'My Courses', href: '/dashboard/instructor/courses', icon: BookOpen },
  { label: 'AI Generator', href: '/dashboard/instructor/courses', icon: Sparkles },
  { label: 'Analytics', href: '/dashboard/instructor/analytics', icon: BarChart3 },
  { label: 'Profile', href: '/dashboard/instructor/profile', icon: User },
];

export default function InstructorAnalyticsPage() {
  const { data } = useQuery<InstructorAnalytics>({
    queryKey: ['analytics', 'instructor'],
    queryFn: () => api.get('/analytics/instructor').then(r => r.data),
  });

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="instructor" />
      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-8">Course Analytics</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h2 className="font-bold mb-5">Monthly Enrollments</h2>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={data?.enrollmentsByMonth.map(m => ({ month: m._id, count: m.count })) || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))"/>
                <XAxis dataKey="month" tick={{ fontSize: 11 }}/><YAxis tick={{ fontSize: 11 }}/><Tooltip/>
                <Line type="monotone" dataKey="count" stroke="rgb(var(--color-primary))" strokeWidth={2}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="card p-6">
            <h2 className="font-bold mb-5">Revenue per Course</h2>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={data?.courses.map(c => ({ name: c.title.slice(0,18)+'...', revenue: c.price * c.totalEnrollments })) || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))"/>
                <XAxis dataKey="name" tick={{ fontSize: 10 }}/><YAxis tick={{ fontSize: 11 }} tickFormatter={v => `$${v}`}/><Tooltip formatter={(v: any) => formatPrice(Number(v))}/>
                <Bar dataKey="revenue" fill="#10b981" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}