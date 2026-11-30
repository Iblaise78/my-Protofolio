"use client";

import { ArrowUp } from "lucide-react";
import { buttonClass } from "@/components/ui/button";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className={buttonClass("secondary", "md")}
    >
      <ArrowUp aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5" />
      Back to top
    </button>
  );
}
