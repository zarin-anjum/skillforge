import Link from 'next/link';
import { Sparkles, Route, ArrowRight } from 'lucide-react';

export default function AIFeaturesSection() {
  return (
    <section className="container-wide py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">AI-Powered Features</h2>
        <p className="section-subtitle">Claude AI supercharges your learning experience</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { icon: Sparkles, title: 'AI Course Generator', desc: 'Instructors can generate complete course descriptions, curriculum, and learning outcomes instantly. Just enter your topic — Claude builds the structure.', cta: 'For Instructors', href: '/dashboard/instructor', color: 'rgb(var(--color-primary))' },
          { icon: Route, title: 'Smart Learning Paths', desc: 'Tell us your career goal. Our AI analyzes your enrolled courses and skills to create a personalized roadmap with weekly study plans and milestones.', cta: 'Get My Path', href: '/dashboard/student/learning-path', color: 'rgb(var(--color-accent))' },
        ].map(({ icon: Icon, title, desc, cta, href, color }) => (
          <div key={title} className="card p-8 flex flex-col gap-5">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${color}20` }}>
              <Icon className="w-6 h-6" style={{ color }} />
            </div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p style={{ color: 'rgb(var(--color-text-muted))' }}>{desc}</p>
            <Link href={href} className="btn-primary self-start mt-auto">{cta} <ArrowRight className="w-4 h-4" /></Link>
          </div>
        ))}
      </div>
    </section>
  );
}
