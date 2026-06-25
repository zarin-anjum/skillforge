import { Star } from 'lucide-react';

const TESTIMONIALS = [
  { name: 'Aisha Rahman', role: 'Frontend Developer at Google', avatar: 'https://i.pravatar.cc/80?img=1', text: 'SkillForge helped me land my dream job. The React course was incredibly detailed and the AI learning path kept me on track.', rating: 5 },
  { name: 'Marcus Johnson', role: 'Data Scientist at Stripe', avatar: 'https://i.pravatar.cc/80?img=3', text: "The Python & ML course is unmatched. Real datasets, practical projects — I went from zero to deploying models in 3 months.", rating: 5 },
  { name: 'Priya Sharma', role: 'UX Designer at Figma', avatar: 'https://i.pravatar.cc/80?img=5', text: "The design courses here are genuinely top-tier. I've recommended SkillForge to my entire team.", rating: 5 },
];

export default function TestimonialsSection() {
  return (
    <section style={{ backgroundColor: 'rgb(var(--color-surface))' }} className="py-20">
      <div className="container-wide">
        <div className="text-center mb-12">
          <h2 className="section-title">What Our Learners Say</h2>
          <p className="section-subtitle">Join thousands of professionals who transformed their careers</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="card p-6 flex flex-col gap-4">
              <div className="flex gap-0.5">{Array(t.rating).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-sm leading-relaxed italic" style={{ color: 'rgb(var(--color-text-muted))' }}>"{t.text}"</p>
              <div className="flex items-center gap-3 mt-auto">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs" style={{ color: 'rgb(var(--color-text-muted))' }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
