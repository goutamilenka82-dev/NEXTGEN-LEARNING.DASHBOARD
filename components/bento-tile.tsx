"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const tileVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function BentoTile({
  children,
  className = "",
  mesh = true,
  as: Component = "article",
}: {
  children: ReactNode;
  className?: string;
  mesh?: boolean;
  as?: "article" | "section";
}) {
  const MotionComponent = motion[Component];

  return (
    <MotionComponent
      variants={tileVariants}
      whileHover={{ scale: 1.015 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`group relative overflow-hidden rounded-bento border border-void-border bg-void-surface p-6 shadow-glow/0 transition-shadow duration-300 hover:shadow-glow ${className}`}
      style={{ willChange: "transform" }}
    >
      {mesh && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-mesh-violet opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative z-10">{children}</div>
    </MotionComponent>
  );
}
