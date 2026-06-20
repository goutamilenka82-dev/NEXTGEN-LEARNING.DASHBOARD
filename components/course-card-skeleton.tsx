export function CourseCardSkeleton() {
  return (
    <div
      className="rounded-bento border border-void-border bg-void-surface p-6"
      role="status"
      aria-label="Loading course"
    >
      <div className="flex items-start justify-between">
        <div className="h-10 w-10 animate-pulse-soft rounded-lg bg-void-raised" />
        <div className="h-3 w-8 animate-pulse-soft rounded bg-void-raised" />
      </div>
      <div className="mt-4 h-4 w-3/4 animate-pulse-soft rounded bg-void-raised" />
      <div className="mt-4 h-1.5 w-full animate-pulse-soft rounded-full bg-void-raised" />
    </div>
  );
}
