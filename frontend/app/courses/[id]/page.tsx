"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CourseCard from "@/components/cards/CourseCard";
import {
  Star,
  Clock,
  Users,
  BookOpen,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";
import { formatPrice, formatNumber, levelBg } from "@/lib/utils";
import type { CourseDetail } from "@/types";
import Image from "next/image";

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const { data, isLoading } = useQuery<CourseDetail>({
    queryKey: ["course", id],
    queryFn: () => api.get(`/courses/${id}`).then((r) => r.data),
  });

  const { data: enrollmentData } = useQuery({
    queryKey: ["enrollment", id],
    queryFn: () => api.get(`/enrollments/check/${id}`).then((r) => r.data),
  });

  const isEnrolled = enrollmentData?.enrolled;

  if (isLoading)
    return (
      <>
        <Navbar />
        <div className="container-wide py-10">
          <div className="skeleton h-10 w-2/3 mb-4" />
          <div className="skeleton h-64 w-full rounded-xl" />
        </div>
      </>
    );

  if (!data) return null;
  const { course, reviews, related } = data;

  return (
    <>
      <Navbar />
      <main className="container-wide py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div>
              <span className={`badge mb-3 ${levelBg(course.level)}`}>
                {course.level}
              </span>
              <h1 className="text-3xl font-bold mb-3">{course.title}</h1>
              <p style={{ color: "rgb(var(--color-text-muted))" }}>
                {course.shortDescription}
              </p>
              <div
                className="flex flex-wrap gap-4 mt-4 text-sm"
                style={{ color: "rgb(var(--color-text-muted))" }}
              >
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {course.rating} ({formatNumber(course.totalRatings)} reviews)
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {formatNumber(course.totalEnrollments)} students
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {course.duration}h total
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {course.totalLessons} lessons
                </span>
              </div>
            </div>

            <div className="relative h-64 md:h-96 rounded-xl overflow-hidden">
              <Image
                src={course.thumbnail}
                alt={course.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="card p-6">
              <h2 className="text-xl font-bold mb-4">About this Course</h2>
              <div
                className="prose text-sm leading-relaxed whitespace-pre-line"
                style={{ color: "rgb(var(--color-text-muted))" }}
              >
                {course.description}
              </div>
            </div>

            {course.outcomes?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">What you'll learn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {course.outcomes.map((o) => (
                    <div key={o} className="flex items-start gap-2 text-sm">
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 shrink-0"
                        style={{ color: "rgb(var(--color-primary))" }}
                      />
                      {o}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {course.curriculum?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">Course Curriculum</h2>
                <div className="flex flex-col gap-3">
                  {course.curriculum.map((sec, i) => (
                    <details
                      key={i}
                      className="border rounded-lg"
                      style={{ borderColor: "rgb(var(--color-border))" }}
                    >
                      <summary className="p-4 font-semibold text-sm cursor-pointer">
                        {sec.section} ({sec.lessons.length} lessons)
                      </summary>
                      <ul className="px-4 pb-3 flex flex-col gap-2">
                        {sec.lessons.map((l, j) => (
                          <li
                            key={j}
                            className="flex items-center justify-between text-sm py-1.5 border-t"
                            style={{ borderColor: "rgb(var(--color-border))" }}
                          >
                            <span className="flex items-center gap-2">
                              <PlayCircle
                                className="w-4 h-4"
                                style={{ color: "rgb(var(--color-primary))" }}
                              />
                              {l.title}
                            </span>
                            <span
                              style={{ color: "rgb(var(--color-text-muted))" }}
                            >
                              {l.duration}min
                            </span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </div>
            )}

            {reviews.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">Student Reviews</h2>
                <div className="flex flex-col gap-5">
                  {reviews.map((r) => (
                    <div
                      key={r._id}
                      className="border-b pb-5"
                      style={{ borderColor: "rgb(var(--color-border))" }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <img
                          src={
                            r.userAvatar ||
                            `https://i.pravatar.cc/40?u=${r.userId}`
                          }
                          alt={r.userName}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <p className="text-sm font-semibold">{r.userName}</p>
                          <div className="flex gap-0.5">
                            {Array(r.rating)
                              .fill(0)
                              .map((_, i) => (
                                <Star
                                  key={i}
                                  className="w-3 h-3 fill-amber-400 text-amber-400"
                                />
                              ))}
                          </div>
                        </div>
                      </div>
                      <p
                        className="text-sm"
                        style={{ color: "rgb(var(--color-text-muted))" }}
                      >
                        {r.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-20 flex flex-col gap-4">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">
                  {formatPrice(course.price)}
                </span>
                {course.originalPrice > course.price && (
                  <span
                    className="text-lg line-through"
                    style={{ color: "rgb(var(--color-text-muted))" }}
                  >
                    {formatPrice(course.originalPrice)}
                  </span>
                )}
              </div>
              <button
                onClick={async () => {
                  if (isEnrolled) return;
                  try {
                    await api.post("/enrollments", { courseId: course._id });
                    toast.success("Enrolled successfully!");
                  } catch (err: any) {
                    toast.error(err.message || "Failed to enroll");
                  }
                }}
                disabled={isEnrolled}
                className={`w-full py-3 text-base justify-center ${isEnrolled ? "btn-outline cursor-not-allowed opacity-60" : "btn-primary"}`}
              >
                {isEnrolled ? "✓ Already Enrolled" : "Enroll Now"}
              </button>
              <p
                className="text-xs text-center"
                style={{ color: "rgb(var(--color-text-muted))" }}
              >
                30-Day Money-Back Guarantee
              </p>
              <div
                className="border-t pt-4 flex flex-col gap-2 text-sm"
                style={{ borderColor: "rgb(var(--color-border))" }}
              >
                <p>
                  <strong>Instructor:</strong> {course.instructor.name}
                </p>
                <p>
                  <strong>Language:</strong> {course.language}
                </p>
                <p>
                  <strong>Category:</strong> {course.category}
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {course.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full text-xs"
                      style={{
                        background: "rgb(var(--color-border))",
                        color: "rgb(var(--color-text-muted))",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Related Courses</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((c) => (
                <CourseCard key={c._id} course={c} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
