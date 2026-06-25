'use client';
import { useState, useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CourseCard from '@/components/cards/CourseCard';
import CourseCardSkeleton from '@/components/cards/CourseCardSkeleton';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { PaginatedCourses } from '@/types';

const CATEGORIES = ['Web Development', 'Data Science', 'Design', 'Cloud Computing', 'Backend Development', 'DevOps', 'Cybersecurity'];
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const SORT_OPTIONS = [
  { value: '-createdAt', label: 'Newest' },
  { value: '-rating', label: 'Top Rated' },
  { value: '-totalEnrollments', label: 'Most Popular' },
  { value: 'price', label: 'Price: Low' },
  { value: '-price', label: 'Price: High' },
];

function useDebounce<T>(value: T, delay: number): T {
  const [d, setD] = useState(value);
  useEffect(() => { const t = setTimeout(() => setD(value), delay); return () => clearTimeout(t); }, [value, delay]);
  return d;
}

export default function CoursesPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');
  const [sort, setSort] = useState('-createdAt');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading } = useQuery<PaginatedCourses>({
    queryKey: ['courses', debouncedSearch, category, level, sort, page],
    queryFn: () => {
      const params = new URLSearchParams({ sort, page: String(page), limit: '12' });
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (category) params.set('category', category);
      if (level) params.set('level', level);
      return api.get(`/courses?${params}`).then(r => r.data);
    },
  });

  const clearFilters = () => { setSearch(''); setCategory(''); setLevel(''); setSort('-createdAt'); setPage(1); };
  const hasFilters = search || category || level;

  return (
    <>
      <Navbar />
      <main className="container-wide py-10 min-h-screen">
        <div className="mb-8">
          <h1 className="section-title">Browse All Courses</h1>
          <p className="mt-2" style={{ color: 'rgb(var(--color-text-muted))' }}>{data?.pagination.total ?? '—'} courses available</p>
        </div>

        {/* Search + Filter bar */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'rgb(var(--color-text-muted))' }} />
            <input className="input pl-10" placeholder="Search courses..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <select className="input w-full md:w-48" value={sort} onChange={e => setSort(e.target.value)}>
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <button onClick={() => setShowFilters(!showFilters)} className="btn-outline gap-2">
            <SlidersHorizontal className="w-4 h-4" /> Filters
            {hasFilters && <span className="w-2 h-2 rounded-full bg-indigo-500" />}
          </button>
          {hasFilters && <button onClick={clearFilters} className="flex items-center gap-1 text-sm" style={{ color: 'rgb(var(--color-text-muted))' }}><X className="w-4 h-4" /> Clear</button>}
        </div>

        {showFilters && (
          <div className="card p-5 mb-6 flex flex-wrap gap-6">
            <div>
              <p className="text-sm font-semibold mb-2">Category</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(c => (
                  <button key={c} onClick={() => { setCategory(category === c ? '' : c); setPage(1); }}
                    className="px-3 py-1 rounded-full text-xs font-medium border transition-colors"
                    style={{ borderColor: category === c ? 'rgb(var(--color-primary))' : 'rgb(var(--color-border))', background: category === c ? 'rgb(var(--color-primary))' : 'transparent', color: category === c ? 'white' : 'rgb(var(--color-text-muted))' }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold mb-2">Level</p>
              <div className="flex gap-2">
                {LEVELS.map(l => (
                  <button key={l} onClick={() => { setLevel(level === l ? '' : l); setPage(1); }}
                    className="px-3 py-1 rounded-full text-xs font-medium border capitalize transition-colors"
                    style={{ borderColor: level === l ? 'rgb(var(--color-primary))' : 'rgb(var(--color-border))', background: level === l ? 'rgb(var(--color-primary))' : 'transparent', color: level === l ? 'white' : 'rgb(var(--color-text-muted))' }}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? Array(12).fill(0).map((_, i) => <CourseCardSkeleton key={i} />) : data?.courses.map(c => <CourseCard key={c._id} course={c} />)}
        </div>

        {data && data.pagination.totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {Array.from({ length: data.pagination.totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className="w-9 h-9 rounded-lg text-sm font-medium border transition-colors"
                style={{ borderColor: page === p ? 'rgb(var(--color-primary))' : 'rgb(var(--color-border))', background: page === p ? 'rgb(var(--color-primary))' : 'transparent', color: page === p ? 'white' : 'rgb(var(--color-text))' }}>
                {p}
              </button>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
