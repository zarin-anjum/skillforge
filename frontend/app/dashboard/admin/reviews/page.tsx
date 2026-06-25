'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { LayoutDashboard, Users, BookOpen, BarChart3, Star, Shield, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';

const NAV = [
  { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
  { label: 'Users', href: '/dashboard/admin/users', icon: Users },
  { label: 'Courses', href: '/dashboard/admin/courses', icon: BookOpen },
  { label: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
  { label: 'Reviews', href: '/dashboard/admin/reviews', icon: Star },
  { label: 'Profile', href: '/dashboard/admin/profile', icon: Shield },
];

export default function AdminReviewsPage() {
  const qc = useQueryClient();
  const { data: reviews = [] } = useQuery({
    queryKey: ['admin', 'reviews'],
    queryFn: () => api.get('/reviews/pending').then(r => r.data),
  });

  const { mutate: updateStatus } = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => api.patch(`/reviews/${id}/status`, { status }),
    onSuccess: (_, vars) => { toast.success(`Review ${vars.status}`); qc.invalidateQueries({ queryKey: ['admin', 'reviews'] }); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="admin" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Review Moderation</h1>
          <p className="mt-1" style={{ color: 'rgb(var(--color-text-muted))' }}>{reviews.length} pending reviews</p>
        </div>
        {reviews.length === 0 ? (
          <div className="card p-12 text-center">
            <Star className="w-10 h-10 mx-auto mb-3" style={{ color: 'rgb(var(--color-border))' }} />
            <p style={{ color: 'rgb(var(--color-text-muted))' }}>No pending reviews</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {reviews.map((r: any) => (
              <div key={r._id} className="card p-5 flex items-start gap-4">
                <img src={r.userAvatar || `https://i.pravatar.cc/40?u=${r.userId}`} alt={r.userName} className="w-10 h-10 rounded-full shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm">{r.userName}</p>
                    <div className="flex gap-0.5">{Array(r.rating).fill(0).map((_,i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400"/>)}</div>
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: 'rgb(var(--color-text-muted))' }}>on <em>{(r.courseId as any)?.title}</em></p>
                  <p className="text-sm mt-2">{r.comment}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => updateStatus({ id: r._id, status: 'approved' })} className="p-2 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors"><Check className="w-4 h-4"/></button>
                  <button onClick={() => updateStatus({ id: r._id, status: 'rejected' })} className="p-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition-colors"><X className="w-4 h-4"/></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}