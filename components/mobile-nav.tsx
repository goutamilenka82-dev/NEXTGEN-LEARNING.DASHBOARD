"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutGrid, BookOpen, BarChart3, Settings } from "lucide-react";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "progress", label: "Progress", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

export function MobileNav() {
  const [active, setActive] = useState("overview");

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-void-border bg-void-surface/95 px-2 py-2 backdrop-blur md:hidden"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            aria-current={isActive ? "page" : undefined}
            aria-label={item.label}
            className="relative flex flex-1 flex-col items-center gap-1 rounded-lg py-1.5 text-white/55"
          >
            {isActive && (
              <motion.span
                layoutId="mobile-nav-highlight"
                className="absolute inset-0 rounded-lg bg-void-raised"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
            <Icon
              className={`relative z-10 h-5 w-5 ${
                isActive ? "text-comet-cyan" : ""
              }`}
            />
            <span
              className={`relative z-10 text-[10px] ${
                isActive ? "text-white" : ""
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
