'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { LayoutDashboard, Users, BookOpen, BarChart3, Star, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import type { User } from '@/types';

const NAV = [
  { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
  { label: 'Users', href: '/dashboard/admin/users', icon: Users },
  { label: 'Courses', href: '/dashboard/admin/courses', icon: BookOpen },
  { label: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
  { label: 'Reviews', href: '/dashboard/admin/reviews', icon: Star },
  { label: 'Profile', href: '/dashboard/admin/profile', icon: Shield },
];

export default function AdminUsersPage() {
  const qc = useQueryClient();
  const { data: users = [] } = useQuery<User[]>({
    queryKey: ['admin', 'users'],
    queryFn: () => api.get('/users').then(r => r.data),
  });

  const { mutate: updateRole } = useMutation({
    mutationFn: ({ id, role }: { id: string; role: string }) => api.patch(`/users/${id}/role`, { role }),
    onSuccess: () => { toast.success('Role updated'); qc.invalidateQueries({ queryKey: ['admin', 'users'] }); },
    onError: (e: Error) => toast.error(e.message),
  });

  const roleBadge = (role: string) => ({
    admin: 'bg-red-100 text-red-700',
    instructor: 'bg-indigo-100 text-indigo-700',
    student: 'bg-emerald-100 text-emerald-700',
  }[role] || '');

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="admin" />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="mt-1" style={{ color: 'rgb(var(--color-text-muted))' }}>{users.length} registered users</p>
        </div>
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
                <tr>
                  {['User', 'Email', 'Role', 'Joined', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: 'rgb(var(--color-text-muted))' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id} className="border-t" style={{ borderColor: 'rgb(var(--color-border))' }}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <img src={u.avatar || `https://i.pravatar.cc/32?u=${u.email}`} alt="" className="w-7 h-7 rounded-full object-cover" />
                        <span className="font-medium">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3" style={{ color: 'rgb(var(--color-text-muted))' }}>{u.email}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${roleBadge(u.role)}`}>{u.role}</span>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: 'rgb(var(--color-text-muted))' }}>
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <select className="text-xs border rounded px-2 py-1"
                        style={{ borderColor: 'rgb(var(--color-border))', background: 'transparent' }}
                        value={u.role}
                        onChange={e => updateRole({ id: u._id, role: e.target.value })}>
                        <option value="student">student</option>
                        <option value="instructor">instructor</option>
                        <option value="admin">admin</option>
                      </select>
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