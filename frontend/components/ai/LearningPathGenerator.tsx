'use client';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Sparkles, Route, CheckCircle2, Target, Calendar, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import type { LearningPath } from '@/types';
import Link from 'next/link';

export default function LearningPathGenerator() {
  const [goal, setGoal] = useState('');
  const [skills, setSkills] = useState('');
  const [hours, setHours] = useState('5');
  const [result, setResult] = useState<LearningPath | null>(null);

  const { mutate: generate, isPending } = useMutation({
    mutationFn: () =>
      api.post('/ai/learning-path', {
        goal,
        currentSkills: skills,
        availableHoursPerWeek: Number(hours),
      }).then(r => r.data.data),
    onSuccess: (data: LearningPath) => {
      setResult(data);
      toast.success('Your personalized learning path is ready!');
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const PHASE_COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-8">
      {/* Input form */}
      <div className="card p-8 flex flex-col gap-5">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-xl" style={{ background: 'rgb(var(--color-primary) / 0.1)' }}>
            <Sparkles className="w-5 h-5" style={{ color: 'rgb(var(--color-primary))' }} />
          </div>
          <div>
            <h2 className="text-lg font-bold">AI Learning Path Generator</h2>
            <p className="text-sm" style={{ color: 'rgb(var(--color-text-muted))' }}>
              Tell Claude your goal and get a personalized roadmap
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold">Your Career Goal *</label>
          <input className="input" placeholder="e.g. Become a full-stack developer and land a job at a tech company"
            value={goal} onChange={e => setGoal(e.target.value)} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold">Current Skills</label>
          <input className="input" placeholder="e.g. Basic HTML/CSS, some JavaScript"
            value={skills} onChange={e => setSkills(e.target.value)} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold">Hours available per week</label>
          <select className="input" value={hours} onChange={e => setHours(e.target.value)}>
            {['2', '5', '10', '15', '20'].map(h => <option key={h} value={h}>{h} hours/week</option>)}
          </select>
        </div>

        <button onClick={() => generate()} disabled={!goal.trim() || isPending}
          className="btn-primary justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed">
          {isPending ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating your path...</> : <><Route className="w-4 h-4" /> Generate My Learning Path</>}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="flex flex-col gap-6">
          {/* Summary */}
          <div className="card p-6" style={{ borderLeft: '4px solid rgb(var(--color-primary))' }}>
            <h3 className="text-xl font-bold mb-2">{result.pathTitle}</h3>
            <p style={{ color: 'rgb(var(--color-text-muted))' }}>{result.summary}</p>
            <div className="flex gap-4 mt-4 text-sm">
              <span className="flex items-center gap-1.5 font-medium">
                <Calendar className="w-4 h-4" style={{ color: 'rgb(var(--color-primary))' }} />
                {result.estimatedWeeks} weeks
              </span>
            </div>
          </div>

          {/* Phases */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold">Your Roadmap</h3>
            {result.phases.map((phase, i) => (
              <div key={phase.phase} className="card p-6 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{ background: PHASE_COLORS[i % PHASE_COLORS.length] }}>
                    {phase.phase}
                  </div>
                  <div>
                    <h4 className="font-semibold">{phase.title}</h4>
                    <span className="text-xs" style={{ color: 'rgb(var(--color-text-muted))' }}>{phase.duration}</span>
                  </div>
                </div>
                <p className="text-sm" style={{ color: 'rgb(var(--color-text-muted))' }}>{phase.description}</p>

                {phase.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {phase.skills.map(s => (
                      <span key={s} className="px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{ background: `${PHASE_COLORS[i % PHASE_COLORS.length]}20`, color: PHASE_COLORS[i % PHASE_COLORS.length] }}>
                        {s}
                      </span>
                    ))}
                  </div>
                )}

                {/* Recommended courses from platform */}
                {result.availableCourses?.filter(c =>
                  phase.recommendedCourseIds?.includes(c._id)
                ).map(c => (
                  <Link key={c._id} href={`/courses/${c._id}`}
                    className="flex items-center gap-3 p-3 rounded-lg border transition-colors hover:border-indigo-300"
                    style={{ borderColor: 'rgb(var(--color-border))' }}>
                    <img src={c.thumbnail} alt={c.title} className="w-10 h-8 rounded object-cover flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{c.title}</p>
                      <p className="text-xs" style={{ color: 'rgb(var(--color-text-muted))' }}>{c.duration}h · {c.level}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>

          {/* Milestones */}
          {result.milestones?.length > 0 && (
            <div className="card p-6">
              <h3 className="font-bold mb-4">Milestones</h3>
              <div className="flex flex-col gap-3">
                {result.milestones.map((m, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: '#10b981' }} />
                    {m}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Career outcomes */}
          {result.careerOutcomes?.length > 0 && (
            <div className="card p-6" style={{ background: 'rgb(var(--color-primary) / 0.05)' }}>
              <h3 className="font-bold mb-4 flex items-center gap-2"><Target className="w-5 h-5" style={{ color: 'rgb(var(--color-primary))' }} />Career Outcomes</h3>
              <ul className="flex flex-col gap-2">
                {result.careerOutcomes.map((o, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'rgb(var(--color-primary))' }} />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Weekly plan */}
          {result.weeklyPlan && (
            <div className="card p-6">
              <h3 className="font-bold mb-3">Suggested Weekly Study Schedule</h3>
              <p className="text-sm" style={{ color: 'rgb(var(--color-text-muted))' }}>{result.weeklyPlan}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
