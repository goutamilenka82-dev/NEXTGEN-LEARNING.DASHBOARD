"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  BookOpen,
  BarChart3,
  Settings,
  Orbit,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "progress", label: "Progress", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const [active, setActive] = useState("overview");

  return (
    <nav
      aria-label="Primary"
      className="flex h-full w-16 flex-col items-center gap-1 border-r border-void-border bg-void-surface py-5 md:w-20"
    >
      <div className="mb-6 flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-comet-violet to-comet-cyan">
        <Orbit className="h-5 w-5 text-void" aria-hidden="true" />
      </div>

      <ul className="flex flex-1 flex-col items-center gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <li key={item.id} className="relative w-full px-2">
              <button
                onClick={() => setActive(item.id)}
                aria-current={isActive ? "page" : undefined}
                aria-label={item.label}
                className="relative flex w-full items-center justify-center rounded-xl py-3 text-white/55 transition-colors hover:text-white"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-highlight"
                    className="absolute inset-0 rounded-xl bg-void-raised ring-1 ring-comet-violet/40"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <Icon
                  className={`relative z-10 h-5 w-5 ${
                    isActive ? "text-comet-cyan" : ""
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
