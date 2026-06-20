# Orbit — Next-Gen Learning Dashboard

A dark, motion-driven student dashboard prototype built with the Next.js
App Router, Supabase, Tailwind CSS, and Framer Motion.

## Design direction

The visual concept is **"comet trail"**: instead of a generic flame-and-number
streak badge, the streak indicator (`components/streak-trail.tsx`) renders
each day of the current streak as a point of light along a fading trail,
brightest at the head. It's the one deliberately custom flourish; everything
else (cards, type, spacing) stays quiet and consistent so that signature
reads clearly instead of competing for attention.

Palette: near-black surfaces (`#06070a` / `#0d0f14`) with a violet→cyan
accent gradient (`#a78bfa` → `#5eead4`), plus a fixed-position SVG noise
overlay so the blacks don't read as flat plastic. Typography pairs Space
Grotesk (display) with Inter (body) and IBM Plex Mono for numeric/data
labels (streak count, percentages, dates).

## Server / client component split

- **Server components** (default): `app/page.tsx`, `components/course-grid.tsx`,
  `components/course-card.tsx`, `components/hero-tile.tsx`. These don't need
  interactivity, so they render on the server and ship no extra JS. The
  Supabase fetch happens inside `CourseGrid`, an `async` Server Component —
  no client-side `useEffect` fetch, no loading flicker on first paint.
- **Client components** (`"use client"`): anything touching Framer Motion
  (`bento-tile.tsx`, `stagger-grid.tsx`, `progress-bar.tsx`,
  `streak-trail.tsx`, `activity-tile.tsx`) or local UI state (`sidebar.tsx`,
  `mobile-nav.tsx` for the `layoutId` nav highlight). Motion and `useState`
  both require a client boundary, so each of these is the smallest possible
  leaf component — the boundary doesn't creep up into the server-rendered
  page shell.

## Data fetching & loading states

`lib/courses.ts` wraps the Supabase query in a discriminated union
(`CoursesResult`) rather than throwing, so `CourseGrid` can render three
distinct states precisely: missing env vars, a Supabase error, or an empty
table — instead of one generic try/catch swallowing the difference.

`CourseGrid` is wrapped in `<Suspense>` inside `app/page.tsx` with
`CourseCardSkeleton` tiles as the fallback (pulsing via the
`animate-pulse-soft` keyframe in `tailwind.config.ts`). `app/loading.tsx`
additionally covers the route-level transition (e.g. client-side
navigation back to `/`).

## Animation notes

- All entrance and hover animations use `transform`/`opacity` only — no
  `width`/`height`/`top`/`left` animations that would trigger layout or
  paint. The progress bar is the one exception by necessity (it animates
  `width` to show fill percentage), so it's isolated to its own small box
  with `overflow-hidden` to contain any reflow to that element alone.
- Hover elevation and the sidebar/mobile nav highlight both use
  `type: "spring", stiffness: 300, damping: 20` (or close to it) for the
  springy, non-linear feel the brief asked for.
- The nav highlight uses a shared `layoutId` so it slides between items
  instead of jump-cutting.

## Challenges / trade-offs

- **No live Supabase project**: this submission ships against the schema
  in `supabase/seed.sql`. Without real credentials in `.env.local`, the
  dashboard intentionally falls into the "no Supabase connection yet"
  empty state rather than crashing — that's the `empty-config` branch in
  `lib/courses.ts`, distinct from a genuine connection error.
- **Icon mapping**: `icon_name` is a free-text column, so
  `lib/icon-map.ts` maintains an explicit allow-list and falls back to a
  default icon for any unrecognized value, rather than trying to
  dynamically import arbitrary strings from `lucide-react` (which Next.js
  can't tree-shake safely anyway).

## Setup

```bash
npm install
cp .env.example .env.local   # fill in your Supabase project URL + anon key
```

In the Supabase SQL editor, run `supabase/seed.sql` to create the
`courses` table, enable RLS with a public-read policy, and insert four
sample rows.

```bash
npm run dev
```
