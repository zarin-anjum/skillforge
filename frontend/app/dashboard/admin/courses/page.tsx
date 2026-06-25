'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { LayoutDashboard, Users, BookOpen, BarChart3, Star, Shield, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatPrice } from '@/lib/utils';
import type { PaginatedCourses } from '@/types';

const NAV = [
  { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
  { label: 'Users', href: '/dashboard/admin/users', icon: Users },
  { label: 'Courses', href: '/dashboard/admin/courses', icon: BookOpen },
  { label: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
  { label: 'Reviews', href: '/dashboard/admin/reviews', icon: Star },
  { label: 'Profile', href: '/dashboard/admin/profile', icon: Shield },
];

export default function AdminCoursesPage() {
  const qc = useQueryClient();
  const { data } = useQuery<PaginatedCourses>({
    queryKey: ['admin', 'courses'],
    queryFn: () => api.get('/courses?limit=50').then(r => r.data),
  });

  const { mutate: deleteCourse } = useMutation({
    mutationFn: (id: string) => api.delete(`/courses/${id}`),
    onSuccess: () => { toast.success('Course deleted'); qc.invalidateQueries({ queryKey: ['admin', 'courses'] }); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="admin" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">All Courses</h1>
          <p className="mt-1" style={{ color: 'rgb(var(--color-text-muted))' }}>{data?.pagination.total ?? 0} total courses</p>
        </div>
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
                <tr>
                  {['Course', 'Instructor', 'Price', 'Enrollments', 'Rating', 'Status', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: 'rgb(var(--color-text-muted))' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data?.courses.map(c => (
                  <tr key={c._id} className="border-t" style={{ borderColor: 'rgb(var(--color-border))' }}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <img src={c.thumbnail} alt="" className="w-10 h-7 rounded object-cover" />
                        <span className="font-medium truncate max-w-36">{c.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3" style={{ color: 'rgb(var(--color-text-muted))' }}>{c.instructor.name}</td>
                    <td className="px-4 py-3 font-medium">{formatPrice(c.price)}</td>
                    <td className="px-4 py-3">{c.totalEnrollments}</td>
                    <td className="px-4 py-3">⭐ {c.rating}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${c.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => { if(confirm('Delete this course?')) deleteCourse(c._id); }}
                        className="p-1.5 rounded hover:bg-red-50 text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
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