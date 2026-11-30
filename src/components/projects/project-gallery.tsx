"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";
import type { ProjectWithCover } from "./types";

interface Props {
  items: ProjectWithCover[];
  categories: string[];
  limit?: number;
  headingLevel?: "h2" | "h3";
}

export function ProjectGallery({ items, categories, limit, headingLevel }: Props) {
  const [filter, setFilter] = useState<string>("All");

  const filtered = useMemo(
    () => (filter === "All" ? items : items.filter((i) => i.project.category.includes(filter))),
    [filter, items],
  );
  const visible = limit ? filtered.slice(0, limit) : filtered;
  const filters = ["All", ...categories];

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "All" ? items.length : items.filter((i) => i.project.category.includes(f)).length;
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-(--duration-fast)",
                active
                  ? "border-transparent bg-fg text-bg"
                  : "border-line bg-surface text-muted hover:border-line-strong hover:text-fg",
              )}
            >
              {f}
              <span className={cn("font-mono text-[0.7rem]", active ? "opacity-70" : "text-subtle")}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {filtered.length} projects{filter !== "All" ? ` in ${filter}` : ""}.
      </p>
      <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => (
            <motion.li
              key={item.project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard {...item} headingLevel={headingLevel} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
