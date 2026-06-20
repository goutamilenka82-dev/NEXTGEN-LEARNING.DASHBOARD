import { getCourses } from "@/lib/courses";
import { CourseCard } from "@/components/course-card";
import { StaggerGrid } from "@/components/stagger-grid";
import { AlertTriangle } from "lucide-react";

export async function CourseGrid() {
  const result = await getCourses();

  if (result.status === "empty-config") {
    return (
      <div className="col-span-full rounded-bento border border-dashed border-void-border bg-void-surface p-6 text-sm text-white/55">
        <p className="font-display text-white">No Supabase connection yet</p>
        <p className="mt-1">
          Add <code className="text-comet-cyan">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
          and{" "}
          <code className="text-comet-cyan">
            NEXT_PUBLIC_SUPABASE_ANON_KEY
          </code>{" "}
          to your environment, then run{" "}
          <code className="text-comet-cyan">supabase/seed.sql</code> to
          populate the courses table.
        </p>
      </div>
    );
  }

  if (result.status === "error") {
    return (
      <div
        role="alert"
        className="col-span-full flex items-start gap-3 rounded-bento border border-red-500/30 bg-red-500/5 p-6 text-sm text-red-200"
      >
        <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0" />
        <div>
          <p className="font-display text-white">
            Couldn&apos;t reach your courses
          </p>
          <p className="mt-1 text-red-200/80">{result.message}</p>
        </div>
      </div>
    );
  }

  if (result.courses.length === 0) {
    return (
      <div className="col-span-full rounded-bento border border-dashed border-void-border bg-void-surface p-6 text-sm text-white/55">
        No active courses yet. Enroll in one to see it light up here.
      </div>
    );
  }

  return (
    <StaggerGrid className="col-span-full grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {result.courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </StaggerGrid>
  );
}
