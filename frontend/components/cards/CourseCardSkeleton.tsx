export default function CourseCardSkeleton() {
  return (
    <div className="card flex flex-col h-full overflow-hidden">
      <div className="skeleton h-44 w-full" />
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="skeleton h-3 w-24" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-3 w-5/6" />
        <div className="skeleton h-3 w-20 mt-auto" />
        <div className="skeleton h-3 w-40" />
        <div className="flex justify-between pt-2">
          <div className="skeleton h-5 w-16" />
          <div className="skeleton h-8 w-24 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
