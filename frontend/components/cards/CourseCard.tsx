import Link from 'next/link';
import Image from 'next/image';
import { Star, Clock, Users, BookOpen } from 'lucide-react';
import type { Course } from '@/types';
import { formatPrice, formatNumber, levelBg } from '@/lib/utils';

interface Props { course: Course; }

export default function CourseCard({ course }: Props) {
  const discount = course.originalPrice > course.price
    ? Math.round((1 - course.price / course.originalPrice) * 100)
    : 0;

  return (
    <div className="card flex flex-col h-full overflow-hidden">
      <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0">
        <Image src={course.thumbnail} alt={course.title} fill className="object-cover transition-transform duration-300 hover:scale-105" />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">-{discount}%</span>
        )}
        {course.isFree && (
          <span className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">FREE</span>
        )}
        <span className={`absolute top-2 right-2 text-xs font-medium px-2 py-0.5 rounded-full ${levelBg(course.level)}`}>
          {course.level}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-4 gap-3">
        <p className="text-xs font-medium" style={{ color: 'rgb(var(--color-primary))' }}>{course.category}</p>
        <h3 className="font-semibold text-sm leading-snug line-clamp-2" style={{ color: 'rgb(var(--color-text))' }}>{course.title}</h3>
        <p className="text-xs line-clamp-2" style={{ color: 'rgb(var(--color-text-muted))' }}>{course.shortDescription}</p>

        <div className="flex items-center gap-1 mt-auto">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold">{course.rating.toFixed(1)}</span>
          <span className="text-xs" style={{ color: 'rgb(var(--color-text-muted))' }}>({formatNumber(course.totalRatings)})</span>
        </div>

        <div className="flex items-center gap-3 text-xs" style={{ color: 'rgb(var(--color-text-muted))' }}>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}h</span>
          <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{course.totalLessons} lessons</span>
          <span className="flex items-center gap-1"><Users className="w-3 h-3" />{formatNumber(course.totalEnrollments)}</span>
        </div>

        <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: 'rgb(var(--color-border))' }}>
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold text-base" style={{ color: 'rgb(var(--color-text))' }}>{formatPrice(course.price)}</span>
            {discount > 0 && <span className="text-xs line-through" style={{ color: 'rgb(var(--color-text-muted))' }}>{formatPrice(course.originalPrice)}</span>}
          </div>
          <Link href={`/courses/${course._id}`} className="btn-primary text-xs py-1.5 px-3">View Details</Link>
        </div>
      </div>
    </div>
  );
}
