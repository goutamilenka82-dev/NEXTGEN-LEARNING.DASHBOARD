import { createClient } from "@/lib/supabase/server";
import type { Course } from "@/types/database";

export type CoursesResult =
  | { status: "ok"; courses: Course[] }
  | { status: "empty-config" }
  | { status: "error"; message: string };

/**
 * Fetches the signed-in learner's active courses.
 * Returns a discriminated union so the calling Server Component can
 * render a precise empty/error state instead of throwing in render.
 */
export async function getCourses(): Promise<CoursesResult> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return { status: "empty-config" };
  }

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      return { status: "error", message: error.message };
    }

    return { status: "ok", courses: data ?? [] };
  } catch (err) {
    return {
      status: "error",
      message: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
