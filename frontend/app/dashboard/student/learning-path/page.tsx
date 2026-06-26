'use client';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import LearningPathGenerator from '@/components/ai/LearningPathGenerator';
import { LayoutDashboard, BookOpen, Route, MessageSquare, User } from 'lucide-react';

const NAV = [
  { label: 'Overview', href: '/dashboard/student', icon: LayoutDashboard },
  { label: 'My Courses', href: '/dashboard/student/courses', icon: BookOpen },
  { label: 'Learning Path', href: '/dashboard/student/learning-path', icon: Route },
  { label: 'My Reviews', href: '/dashboard/student/reviews', icon: MessageSquare },
  { label: 'Profile', href: '/dashboard/student/profile', icon: User },
];

export default function LearningPathPage() {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="student" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">AI Learning Path</h1>
          <p className="mt-1" style={{ color: 'rgb(var(--color-text-muted))' }}>
            Get a personalized roadmap powered by Claude AI based on your goals and history.
          </p>
        </div>
        <LearningPathGenerator />
      </main>
    </div>
  );
}
