import { Search, BookOpen, Award } from 'lucide-react';

const STEPS = [
  { icon: Search, title: 'Find Your Course', desc: 'Browse 200+ expert-led courses or let our AI recommend the perfect learning path for your goals.' },
  { icon: BookOpen, title: 'Learn at Your Pace', desc: 'Access bite-sized lessons anytime, anywhere. Track your progress with interactive checkpoints.' },
  { icon: Award, title: 'Earn & Grow', desc: 'Complete courses to earn certificates recognized by top companies. Land your dream job.' },
];

export default function HowItWorksSection() {
  return (
    <section style={{ backgroundColor: 'rgb(var(--color-surface))' }} className="py-20">
      <div className="container-wide">
        <div className="text-center mb-12">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Start learning in 3 simple steps</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="flex flex-col items-center text-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center" style={{ background: 'rgb(var(--color-warm))' }}>{i + 1}</span>
              </div>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgb(var(--color-text-muted))' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
