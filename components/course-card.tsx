import { BentoTile } from "@/components/bento-tile";
import { ProgressBar } from "@/components/progress-bar";
import { resolveIcon } from "@/lib/icon-map";
import type { Course } from "@/types/database";

export function CourseCard({ course }: { course: Course }) {
  const Icon = resolveIcon(course.icon_name);

  return (
    <BentoTile>
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-void-raised ring-1 ring-void-border">
          <Icon className="h-5 w-5 text-comet-cyan" aria-hidden="true" />
        </div>
        <span className="font-mono text-xs text-white/40">
          {course.progress}%
        </span>
      </div>
      <h3 className="mt-4 font-display text-base font-medium text-white">
        {course.title}
      </h3>
      <div className="mt-4">
        <ProgressBar value={course.progress} />
      </div>
    </BentoTile>
  );
}
