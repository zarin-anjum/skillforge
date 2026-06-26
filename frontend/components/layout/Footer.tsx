import Link from 'next/link';
import { BookOpen, GitBranch, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t mt-24" style={{ borderColor: 'rgb(var(--color-border))', backgroundColor: 'rgb(var(--color-surface))' }}>
      <div className="container-wide py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="text-gradient">SkillForge</span>
            </Link>
            <p className="text-sm mb-4" style={{ color: 'rgb(var(--color-text-muted))' }}>
              AI-powered learning platform helping professionals upskill with personalized paths.
            </p>
            <div className="flex gap-3">
              {[{ icon: GitBranch, href: '#' }, { icon: Mail, href: 'mailto:hello@skillforge.dev' }].map(({ icon: Icon, href }) => (
                <a key={href} href={href} className="p-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors" style={{ color: 'rgb(var(--color-text-muted))' }}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: 'Platform', links: [{ label: 'Browse Courses', href: '/courses' }, { label: 'For Instructors', href: '/dashboard/instructor' }, { label: 'Become an Instructor', href: '/sign-up' }] },
            { title: 'Company', links: [{ label: 'About Us', href: '/about' }, { label: 'Blog', href: '/blog' }, { label: 'Contact', href: '/contact' }] },
            { title: 'Support', links: [{ label: 'FAQ', href: '/faq' }, { label: 'Help Center', href: '/contact' }, { label: 'Privacy Policy', href: '/privacy' }, { label: 'Terms of Service', href: '/terms' }] },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="font-semibold mb-4 text-sm">{title}</h4>
              <ul className="flex flex-col gap-2">
                {links.map(l => (
                  <li key={l.href}><Link href={l.href} className="text-sm hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" style={{ color: 'rgb(var(--color-text-muted))' }}>{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t mt-10 pt-6 flex items-center justify-center gap-4" style={{ borderColor: 'rgb(var(--color-border))' }}>
          <p className="text-xs" style={{ color: 'rgb(var(--color-text-muted))' }}>© {new Date().getFullYear()} SkillForge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
