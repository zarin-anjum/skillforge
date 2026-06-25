'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import CourseCard from '@/components/cards/CourseCard';
import CourseCardSkeleton from '@/components/cards/CourseCardSkeleton';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { PaginatedCourses } from '@/types';

export default function FeaturedCourses() {
  const { data, isLoading } = useQuery<PaginatedCourses>({
    queryKey: ['courses', 'featured'],
    queryFn: () => api.get('/courses?featured=true&limit=4').then(r => r.data),
  });

  return (
    <section className="container-wide py-20">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="section-title">Featured Courses</h2>
          <p className="section-subtitle text-left mt-1">Hand-picked by our expert team</p>
        </div>
        <Link href="/courses" className="btn-outline hidden md:inline-flex">View All <ArrowRight className="w-4 h-4" /></Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {isLoading
          ? Array(4).fill(0).map((_, i) => <CourseCardSkeleton key={i} />)
          : data?.courses.map(c => <CourseCard key={c._id} course={c} />)
        }
      </div>
      <div className="text-center mt-8 md:hidden">
        <Link href="/courses" className="btn-primary">View All Courses <ArrowRight className="w-4 h-4" /></Link>
      </div>
    </section>
  );
}
