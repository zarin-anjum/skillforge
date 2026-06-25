'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { LayoutDashboard, Users, BookOpen, BarChart3, Star, Shield } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { AdminAnalytics } from '@/types';

const NAV = [
  { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
  { label: 'Users', href: '/dashboard/admin/users', icon: Users },
  { label: 'Courses', href: '/dashboard/admin/courses', icon: BookOpen },
  { label: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
  { label: 'Reviews', href: '/dashboard/admin/reviews', icon: Star },
  { label: 'Profile', href: '/dashboard/admin/profile', icon: Shield },
];

const COLORS = ['#4f46e5','#06b6d4','#f59e0b','#10b981','#ef4444','#8b5cf6','#ec4899','#0ea5e9'];

export default function AdminAnalyticsPage() {
  const { data } = useQuery<AdminAnalytics>({
    queryKey: ['analytics', 'admin'],
    queryFn: () => api.get('/analytics/admin').then(r => r.data),
  });

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="admin" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8"><h1 className="text-2xl font-bold">Platform Analytics</h1></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h2 className="font-bold mb-5">Monthly Enrollments (12 months)</h2>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={data?.enrollmentsByMonth.map(m => ({ month: m._id, count: m.count })) || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))"/>
                <XAxis dataKey="month" tick={{ fontSize: 11 }}/><YAxis tick={{ fontSize: 11 }}/>
                <Tooltip/><Line type="monotone" dataKey="count" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="card p-6">
            <h2 className="font-bold mb-5">Courses by Category</h2>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={data?.coursesByCategory.map(c => ({ name: c._id, value: c.count })) || []} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90}>
                  {(data?.coursesByCategory || []).map((_,i) => <Cell key={i} fill={COLORS[i % COLORS.length]}/>)}
                </Pie>
                <Tooltip/><Legend iconSize={10} wrapperStyle={{ fontSize: '11px' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="card p-6 lg:col-span-2">
            <h2 className="font-bold mb-5">Course Count by Category</h2>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={data?.coursesByCategory.map(c => ({ name: c._id, courses: c.count })) || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))"/>
                <XAxis dataKey="name" tick={{ fontSize: 11 }}/><YAxis tick={{ fontSize: 11 }}/>
                <Tooltip/><Bar dataKey="courses" fill="#06b6d4" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}