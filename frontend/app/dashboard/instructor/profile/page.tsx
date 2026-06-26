'use client';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { LayoutDashboard, BookOpen, BarChart3, User, Sparkles } from 'lucide-react';

const NAV = [
  { label: 'Overview', href: '/dashboard/instructor', icon: LayoutDashboard },
  { label: 'My Courses', href: '/dashboard/instructor/courses', icon: BookOpen },
  { label: 'AI Generator', href: '/dashboard/instructor/courses', icon: Sparkles },
  { label: 'Analytics', href: '/dashboard/instructor/analytics', icon: BarChart3 },
  { label: 'Profile', href: '/dashboard/instructor/profile', icon: User },
];

export default function InstructorProfilePage() {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="instructor" />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Instructor Profile</h1>
        <div className="card p-6 max-w-xl">
          <p style={{ color: 'rgb(var(--color-text-muted))' }}>Update your bio, expertise areas, and social links. These appear on your public instructor profile visible to all learners.</p>
        </div>
      </main>
    </div>
  );
}