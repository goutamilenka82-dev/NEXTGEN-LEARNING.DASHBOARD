import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { CookieOptions } from "@supabase/ssr";
import type { Database } from "@/types/database";
/**
 * Creates a Supabase client scoped to a single Server Component render.
 * Cookie writes are wrapped in try/catch because Server Components are
 * read-only with respect to cookies — only Server Actions/Route Handlers
 * may set them. We still wire up the setters so session refresh works
 * everywhere else in the app.
 */
export function createClient() {
  const cookieStore = cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: CookieOptions }[]) {
  try {
    cookiesToSet.forEach(({ name, value, options }) =>
      cookieStore.set(name, value, options)
    );
  } catch {
    // Called from a Server Component — safe to ignore.
  }
},
      },
    }
  );
}
