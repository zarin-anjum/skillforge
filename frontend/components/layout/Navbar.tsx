'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser, UserButton, SignInButton } from '@clerk/nextjs';
import { useTheme } from './ThemeProvider';
import { Moon, Sun, BookOpen, Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Courses', href: '/courses' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const { isSignedIn, user } = useUser();
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const role = (user?.publicMetadata?.role as string) || 'student';
  const dashboardHref = `/dashboard/${role}`;

  return (
    <header className="sticky top-0 z-50 w-full border-b" style={{ backgroundColor: 'rgb(var(--color-surface))', borderColor: 'rgb(var(--color-border))' }}>
      <nav className="container-wide flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <span className="text-gradient">SkillForge</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === l.href ? 'text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-900/20' : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-300 dark:hover:text-indigo-400 dark:hover:bg-indigo-900/20'}`}>
              {l.label}
            </Link>
          ))}
          {/* Resources dropdown */}
          <div className="relative">
            <button onClick={() => setResourcesOpen(!resourcesOpen)} className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400">
              Resources <ChevronDown className="w-3 h-3" />
            </button>
            {resourcesOpen && (
              <div className="absolute top-full left-0 mt-1 w-44 card p-1 flex flex-col" onClick={() => setResourcesOpen(false)}>
                <Link href="/faq" className="px-3 py-2 text-sm rounded-md hover:bg-indigo-50 dark:hover:bg-indigo-900/20">FAQ</Link>
                <Link href="/contact" className="px-3 py-2 text-sm rounded-md hover:bg-indigo-50 dark:hover:bg-indigo-900/20">Support</Link>
              </div>
            )}
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <button onClick={toggle} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          {isSignedIn ? (
            <>
              <Link href={dashboardHref} className="hidden md:block btn-outline text-sm py-2 px-4">Dashboard</Link>
              <UserButton afterSignOutUrl="/" />
            </>
          ) : (
            <>
              <SignInButton mode="modal">
                <button className="btn-outline text-sm py-2 px-4">Sign In</button>
              </SignInButton>
              <Link href="/sign-up" className="btn-primary text-sm py-2 px-4 hidden md:inline-flex">Get Started</Link>
            </>
          )}
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t p-4 flex flex-col gap-2" style={{ borderColor: 'rgb(var(--color-border))' }}>
          {NAV_LINKS.map(l => <Link key={l.href} href={l.href} className="sidebar-link" onClick={() => setMenuOpen(false)}>{l.label}</Link>)}
          {isSignedIn && <Link href={dashboardHref} className="sidebar-link" onClick={() => setMenuOpen(false)}>Dashboard</Link>}
        </div>
      )}
    </header>
  );
}
