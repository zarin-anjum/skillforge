import Link from 'next/link';
import { Code, Database, Palette, Cloud, Shield, BarChart3, Globe, Cpu } from 'lucide-react';

const CATEGORIES = [
  { name: 'Web Development', icon: Code, color: '#4f46e5', bg: 'rgba(79,70,229,0.1)' },
  { name: 'Data Science', icon: BarChart3, color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
  { name: 'Design', icon: Palette, color: '#ec4899', bg: 'rgba(236,72,153,0.1)' },
  { name: 'Cloud Computing', icon: Cloud, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  { name: 'Cybersecurity', icon: Shield, color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
  { name: 'Backend Dev', icon: Database, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
  { name: 'DevOps', icon: Globe, color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
  { name: 'AI & ML', icon: Cpu, color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)' },
];

export default function CategoriesSection() {
  return (
    <section className="container-wide py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">Browse by Category</h2>
        <p className="section-subtitle">Find courses that match your career goals</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {CATEGORIES.map(({ name, icon: Icon, color, bg }) => (
          <Link key={name} href={`/courses?category=${encodeURIComponent(name)}`}
            className="card p-5 flex flex-col items-center gap-3 text-center group">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: bg }}>
              <Icon className="w-6 h-6" style={{ color }} />
            </div>
            <span className="text-sm font-medium">{name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
