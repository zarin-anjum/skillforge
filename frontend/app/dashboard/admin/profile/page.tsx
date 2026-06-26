'use client';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { LayoutDashboard, Users, BookOpen, BarChart3, Star, Shield } from 'lucide-react';

const NAV = [
  { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
  { label: 'Users', href: '/dashboard/admin/users', icon: Users },
  { label: 'Courses', href: '/dashboard/admin/courses', icon: BookOpen },
  { label: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
  { label: 'Reviews', href: '/dashboard/admin/reviews', icon: Star },
  { label: 'Profile', href: '/dashboard/admin/profile', icon: Shield },
];

export default function AdminProfilePage() {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="admin" />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Admin Profile</h1>
        <div className="card p-6 max-w-xl">
          <p style={{ color: 'rgb(var(--color-text-muted))' }}>Manage your admin account settings via Clerk's user management portal or the profile settings in the sidebar menu.</p>
        </div>
      </main>
    </div>
  );
}