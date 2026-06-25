'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserButton } from '@clerk/nextjs';
import { useTheme } from '@/components/layout/ThemeProvider';
import { BookOpen, Sun, Moon } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface NavItem { label: string; href: string; icon: LucideIcon; }

interface Props {
  navItems: NavItem[];
  role: string;
}

export default function DashboardSidebar({ navItems, role }: Props) {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  const roleColors: Record<string, string> = {
    student: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    instructor: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    admin: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <aside className="w-64 flex-shrink-0 border-r flex flex-col h-screen sticky top-0"
      style={{ backgroundColor: 'rgb(var(--color-surface))', borderColor: 'rgb(var(--color-border))' }}>
      {/* Logo */}
      <div className="p-6 border-b" style={{ borderColor: 'rgb(var(--color-border))' }}>
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
            <BookOpen className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-gradient">SkillForge</span>
        </Link>
        <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${roleColors[role] || ''}`}>
          {role}
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
        {navItems.map(({ label, href, icon: Icon }) => (
          <Link key={href} href={href}
            className={`sidebar-link ${pathname === href || (href !== `/dashboard/${role}` && pathname.startsWith(href)) ? 'active' : ''}`}>
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t flex items-center justify-between" style={{ borderColor: 'rgb(var(--color-border))' }}>
        <UserButton afterSignOutUrl="/" />
        <button onClick={toggle} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
}
