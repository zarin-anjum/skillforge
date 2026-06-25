'use client';
import { useUser } from '@clerk/nextjs';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { BookOpen, Route, MessageSquare, User, LayoutDashboard, Save } from 'lucide-react';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const NAV = [
  { label: 'Overview', href: '/dashboard/student', icon: LayoutDashboard },
  { label: 'My Courses', href: '/dashboard/student/courses', icon: BookOpen },
  { label: 'Learning Path', href: '/dashboard/student/learning-path', icon: Route },
  { label: 'My Reviews', href: '/dashboard/student/reviews', icon: MessageSquare },
  { label: 'Profile', href: '/dashboard/student/profile', icon: User },
];

export default function StudentProfile() {
  const { user } = useUser();
  const qc = useQueryClient();
  const [form, setForm] = useState({ bio: '', skills: '', learningGoals: '', website: '' });

  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: () => api.get('/users/me').then(r => r.data),
  });

  useEffect(() => {
    if (profile) setForm({
      bio: profile.bio || '',
      skills: (profile.skills || []).join(', '),
      learningGoals: (profile.learningGoals || []).join(', '),
      website: profile.website || '',
    });
  }, [profile]);

  const { mutate: save, isPending } = useMutation({
    mutationFn: () => api.patch('/users/me', {
      bio: form.bio,
      skills: form.skills.split(',').map((s: string) => s.trim()).filter(Boolean),
      learningGoals: form.learningGoals.split(',').map((s: string) => s.trim()).filter(Boolean),
      website: form.website,
    }),
    onSuccess: () => { toast.success('Profile updated!'); qc.invalidateQueries({ queryKey: ['profile'] }); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'rgb(var(--color-bg))' }}>
      <DashboardSidebar navItems={NAV} role="student" />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-8">My Profile</h1>
        <div className="max-w-2xl flex flex-col gap-6">
          <div className="card p-6 flex items-center gap-5">
            <img src={user?.imageUrl} alt={user?.fullName || ''} className="w-20 h-20 rounded-full object-cover" />
            <div>
              <h2 className="text-xl font-bold">{user?.fullName}</h2>
              <p className="text-sm" style={{ color: 'rgb(var(--color-text-muted))' }}>{user?.primaryEmailAddress?.emailAddress}</p>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">Student</span>
            </div>
          </div>

          <div className="card p-6 flex flex-col gap-5">
            <h3 className="font-semibold">Edit Profile</h3>
            {[
              { label: 'Bio', key: 'bio', type: 'textarea', placeholder: 'Tell us about yourself...' },
              { label: 'Skills (comma-separated)', key: 'skills', type: 'text', placeholder: 'React, Python, Figma...' },
              { label: 'Learning Goals (comma-separated)', key: 'learningGoals', type: 'text', placeholder: 'Become a full-stack developer...' },
              { label: 'Website', key: 'website', type: 'text', placeholder: 'https://yoursite.com' },
            ].map(({ label, key, type, placeholder }) => (
              <div key={key} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium">{label}</label>
                {type === 'textarea' ? (
                  <textarea className="input resize-none" rows={3} placeholder={placeholder}
                    value={(form as any)[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                ) : (
                  <input type="text" className="input" placeholder={placeholder}
                    value={(form as any)[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                )}
              </div>
            ))}
            <button onClick={() => save()} disabled={isPending} className="btn-primary self-start">
              <Save className="w-4 h-4" /> {isPending ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
