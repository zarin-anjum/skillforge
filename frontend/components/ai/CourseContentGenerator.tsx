'use client';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Sparkles, CheckCircle2, BookOpen, Tag, Loader2, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import type { GeneratedCourseContent } from '@/types';

interface Props {
  onApply?: (content: GeneratedCourseContent) => void;
}

export default function CourseContentGenerator({ onApply }: Props) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Web Development');
  const [level, setLevel] = useState('beginner');
  const [targetAudience, setTargetAudience] = useState('');
  const [result, setResult] = useState<GeneratedCourseContent | null>(null);
  const [copied, setCopied] = useState(false);

  const { mutate: generate, isPending } = useMutation({
    mutationFn: () =>
      api.post('/ai/generate-course', { title, category, level, targetAudience }).then(r => r.data.data),
    onSuccess: (data: GeneratedCourseContent) => {
      setResult(data);
      toast.success('Course content generated!');
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const copyDescription = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.description);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const CATEGORIES = ['Web Development', 'Data Science', 'Design', 'Cloud Computing', 'Backend Development', 'DevOps', 'Cybersecurity'];

  return (
    <div className="flex flex-col gap-8">
      {/* Input form */}
      <div className="card p-8 flex flex-col gap-5">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-xl" style={{ background: 'rgb(var(--color-primary) / 0.1)' }}>
            <Sparkles className="w-5 h-5" style={{ color: 'rgb(var(--color-primary))' }} />
          </div>
          <div>
            <h2 className="text-lg font-bold">AI Course Content Generator</h2>
            <p className="text-sm" style={{ color: 'rgb(var(--color-text-muted))' }}>
              Claude generates descriptions, curriculum, outcomes, and tags instantly
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-sm font-semibold">Course Title *</label>
            <input className="input" placeholder="e.g. Complete React & Next.js Developer Bootcamp"
              value={title} onChange={e => setTitle(e.target.value)} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold">Category</label>
            <select className="input" value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold">Level</label>
            <select className="input" value={level} onChange={e => setLevel(e.target.value)}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-sm font-semibold">Target Audience (optional)</label>
            <input className="input" placeholder="e.g. Junior developers who know HTML/CSS basics"
              value={targetAudience} onChange={e => setTargetAudience(e.target.value)} />
          </div>
        </div>

        <button onClick={() => generate()} disabled={!title.trim() || isPending}
          className="btn-primary justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed">
          {isPending
            ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating with Claude AI...</>
            : <><Sparkles className="w-4 h-4" /> Generate Course Content</>}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="flex flex-col gap-5">
          {/* Short description */}
          <div className="card p-6">
            <h3 className="font-bold mb-2">Short Description</h3>
            <p className="text-sm italic" style={{ color: 'rgb(var(--color-text-muted))' }}>"{result.shortDescription}"</p>
          </div>

          {/* Full description */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold">Full Description</h3>
              <button onClick={copyDescription} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors"
                style={{ borderColor: 'rgb(var(--color-border))' }}>
                {copied ? <><Check className="w-3.5 h-3.5 text-emerald-500" /> Copied</> : <><Copy className="w-3.5 h-3.5" /> Copy</>}
              </button>
            </div>
            <div className="text-sm leading-7 whitespace-pre-line" style={{ color: 'rgb(var(--color-text-muted))' }}>
              {result.description}
            </div>
          </div>

          {/* Tags */}
          <div className="card p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2"><Tag className="w-4 h-4" /> Tags</h3>
            <div className="flex flex-wrap gap-2">
              {result.tags.map(t => (
                <span key={t} className="px-3 py-1 rounded-full text-sm font-medium"
                  style={{ background: 'rgb(var(--color-primary) / 0.1)', color: 'rgb(var(--color-primary))' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Requirements & Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="card p-6">
              <h3 className="font-bold mb-3">Requirements</h3>
              <ul className="flex flex-col gap-2">
                {result.requirements.map(r => (
                  <li key={r} className="flex items-start gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: 'rgb(var(--color-warm))' }} />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-6">
              <h3 className="font-bold mb-3">Learning Outcomes</h3>
              <ul className="flex flex-col gap-2">
                {result.outcomes.map(o => (
                  <li key={o} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#10b981' }} />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Curriculum */}
          <div className="card p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2"><BookOpen className="w-4 h-4" /> Generated Curriculum</h3>
            <div className="flex flex-col gap-3">
              {result.curriculum.map((sec, i) => (
                <details key={i} className="border rounded-lg" style={{ borderColor: 'rgb(var(--color-border))' }}>
                  <summary className="p-4 font-medium text-sm cursor-pointer">
                    Section {i + 1}: {sec.section} ({sec.lessons.length} lessons)
                  </summary>
                  <ul className="px-4 pb-3 flex flex-col gap-1.5">
                    {sec.lessons.map((l, j) => (
                      <li key={j} className="flex items-center justify-between text-sm py-1.5 border-t" style={{ borderColor: 'rgb(var(--color-border))' }}>
                        <span style={{ color: 'rgb(var(--color-text-muted))' }}>{l.title}</span>
                        <span className="text-xs" style={{ color: 'rgb(var(--color-text-muted))' }}>{l.duration} min</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>

          {onApply && (
            <button onClick={() => onApply(result)} className="btn-primary self-start">
              Apply to Course Form
            </button>
          )}
        </div>
      )}
    </div>
  );
}
