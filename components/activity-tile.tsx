"use client";

import { motion } from "framer-motion";
import { BentoTile } from "@/components/bento-tile";

// Deterministic mock intensities (0-4) for a 7x6 grid — stands in for
// real activity data until an `activity_log` table exists.
const WEEKS = 6;
const DAYS = 7;
const MOCK_INTENSITY = Array.from({ length: WEEKS * DAYS }, (_, i) =>
  Math.abs(Math.sin(i * 1.37) * 4) % 5 | 0
);

const INTENSITY_CLASSES = [
  "bg-void-raised",
  "bg-comet-violet/30",
  "bg-comet-violet/55",
  "bg-comet-cyan/65",
  "bg-comet-cyan",
];

export function ActivityTile() {
  return (
    <BentoTile className="md:col-span-2">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-medium text-white">
          Activity
        </h2>
        <span className="font-mono text-xs text-white/40">last 6 weeks</span>
      </div>

      <div className="mt-5 grid grid-flow-col grid-rows-[repeat(7,1fr)] gap-1.5">
        {MOCK_INTENSITY.map((level, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.01, duration: 0.25 }}
            className={`h-3 w-3 rounded-[3px] ${INTENSITY_CLASSES[level]}`}
            title={`${level} sessions`}
          />
        ))}
      </div>
    </BentoTile>
  );
}
