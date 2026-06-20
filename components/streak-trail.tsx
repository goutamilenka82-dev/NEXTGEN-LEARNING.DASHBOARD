"use client";

import { motion } from "framer-motion";

/**
 * The dashboard's one memorable flourish: each day of the current streak
 * is a point of light along a comet's trail, brightest at the head (today)
 * and fading toward the tail. Replaces the generic "flame icon + number"
 * pattern with something that visually encodes consecutive days.
 */
export function StreakTrail({ days }: { days: number }) {
  const points = Math.min(days, 9);

  return (
    <div className="flex items-center gap-3">
      <svg
        width="160"
        height="28"
        viewBox="0 0 160 28"
        aria-hidden="true"
        className="overflow-visible"
      >
        <defs>
          <linearGradient id="trail-fade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0" />
            <stop offset="100%" stopColor="#5eead4" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <line
          x1="4"
          y1="14"
          x2="156"
          y2="14"
          stroke="url(#trail-fade)"
          strokeWidth="1.5"
        />
        {Array.from({ length: points }).map((_, i) => {
          const x = 16 + i * (136 / Math.max(points - 1, 1));
          const isHead = i === points - 1;
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={14}
              r={isHead ? 5 : 3}
              fill={isHead ? "#5eead4" : "#a78bfa"}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: isHead ? 1 : 0.5 + i * 0.04, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
            />
          );
        })}
      </svg>
      <p className="font-display text-sm text-comet-cyan">
        <span className="font-mono text-base font-semibold">{days}</span>
        <span className="ml-1 text-void-border/0 text-white/60">
          day streak
        </span>
      </p>
    </div>
  );
}
