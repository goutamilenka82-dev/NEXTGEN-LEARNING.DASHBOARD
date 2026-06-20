import { Suspense } from "react";
import { Sidebar } from "@/components/sidebar";
import { MobileNav } from "@/components/mobile-nav";
import { HeroTile } from "@/components/hero-tile";
import { ActivityTile } from "@/components/activity-tile";
import { CourseGrid } from "@/components/course-grid";
import { CourseCardSkeleton } from "@/components/course-card-skeleton";
import { StaggerGrid } from "@/components/stagger-grid";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-void">
      <div className="hidden md:block">
        <Sidebar />
      </div>

      <main className="flex-1 px-4 pb-24 pt-8 sm:px-8 md:pb-10">
        <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <HeroTile name="Goutami" streakDays={6} />
          <ActivityTile />
          <Suspense
            fallback={
              <div className="col-span-full grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <CourseCardSkeleton key={i} />
                ))}
              </div>
            }
          >
            <CourseGrid />
          </Suspense>
        </StaggerGrid>
      </main>

      <MobileNav />
    </div>
  );
}
