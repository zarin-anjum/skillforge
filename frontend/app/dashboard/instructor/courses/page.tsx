'use client';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import CourseContentGenerator from '@/components/ai/CourseContentGenerator';
import { LayoutDashboard, BookOpen, BarChart3, User, Sparkles } from 'lucide-react';

const NAV = [
  { label: 'Overview', href: '/dashboard/instructor', icon: LayoutDashboard },
  { label: 'My Courses', href: '/dashboard/instructor/courses', icon: BookOpen },
  { label: 'AI Generator', href: '/dashboard/instructor/courses', icon: Sparkles },
  { label: 'Analytics', href: '/dashboard/instructor/analytics', icon: BarChart3 },
  { label: 'Profile', href: '/dashboard/instructor/profile', icon: User },
];

export default function InstructorCoursesPage() {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="instructor" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">AI Course Generator</h1>
          <p className="mt-1" style={{ color: 'rgb(var(--color-text-muted))' }}>
            Use Claude AI to instantly generate professional course descriptions, curriculum, and outcomes.
          </p>
        </div>
        <CourseContentGenerator />
      </main>
    </div>
  );
}
