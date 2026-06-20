"use client";

import { motion } from "framer-motion";

export function ProgressBar({ value }: { value: number }) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-void-border"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-comet-cyan to-comet-violet"
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
      />
    </div>
  );
}
