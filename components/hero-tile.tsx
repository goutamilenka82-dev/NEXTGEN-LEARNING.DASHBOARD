import { BentoTile } from "@/components/bento-tile";
import { StreakTrail } from "@/components/streak-trail";

export function HeroTile({
  name,
  streakDays,
}: {
  name: string;
  streakDays: number;
}) {
  return (
    <BentoTile className="md:col-span-2" as="section">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">
        Friday, June 19
      </p>
      <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
        Welcome back, {name}
      </h1>
      <p className="mt-2 max-w-md text-sm text-white/55">
        You&apos;re on a roll — keep the trail lit by finishing one more
        lesson today.
      </p>
      <div className="mt-6">
        <StreakTrail days={streakDays} />
      </div>
    </BentoTile>
  );
}
