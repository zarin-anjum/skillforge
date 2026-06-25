'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ArrowRight, Play, Star, Users, BookOpen, Zap } from 'lucide-react';

const ROTATING_WORDS = ['Developers', 'Designers', 'Data Scientists', 'Marketers', 'Entrepreneurs'];

export default function HeroSection() {
  const [wordIdx, setWordIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWordIdx(i => (i + 1) % ROTATING_WORDS.length), 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden" style={{ minHeight: '65vh', background: 'linear-gradient(135deg, rgb(var(--color-bg)) 0%, rgb(var(--color-surface)) 100%)' }}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10" style={{ background: 'rgb(var(--color-primary))' }} />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full opacity-10" style={{ background: 'rgb(var(--color-accent))' }} />
      </div>

      <div className="container-wide relative py-20 md:py-28 flex flex-col items-center text-center gap-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium" style={{ background: 'rgb(var(--color-primary) / 0.1)', color: 'rgb(var(--color-primary))' }}>
          <Zap className="w-4 h-4" />
          Now with AI-Powered Learning Paths
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl leading-tight">
          Learn skills for<br />
          <span className="text-gradient">{ROTATING_WORDS[wordIdx]}</span>
        </h1>

        <p className="text-xl max-w-2xl" style={{ color: 'rgb(var(--color-text-muted))' }}>
          Master in-demand skills with expert-led courses, AI-personalized learning paths, and a community of 500,000+ learners worldwide.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/courses" className="btn-primary text-base px-8 py-3">
            Explore Courses <ArrowRight className="w-5 h-5" />
          </Link>
          <button className="btn-outline text-base px-8 py-3 flex items-center gap-2">
            <Play className="w-5 h-5" /> Watch Demo
          </button>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-6 pt-4">
          {[
            { icon: Star, label: '4.8/5 avg rating', color: '#f59e0b' },
            { icon: Users, label: '500k+ learners', color: 'rgb(var(--color-primary))' },
            { icon: BookOpen, label: '200+ courses', color: 'rgb(var(--color-accent))' },
          ].map(({ icon: Icon, label, color }) => (
            <div key={label} className="flex items-center gap-2 text-sm font-medium" style={{ color: 'rgb(var(--color-text-muted))' }}>
              <Icon className="w-4 h-4" style={{ color }} />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
