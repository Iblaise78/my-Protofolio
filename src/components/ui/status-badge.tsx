import type { ProjectStatus } from "@/types";
import { statusLabels } from "@/data/projects";
import { cn } from "@/lib/utils";

const tones: Record<ProjectStatus, string> = {
  completed: "text-emerald-700 dark:text-emerald-300",
  "in-progress": "text-amber-800 dark:text-amber-300",
  prototype: "text-fg",
  academic: "text-fg",
  planned: "text-muted",
};

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded bg-surface px-2 py-0.5 text-xs font-medium", tones[status], className)}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      <span className="sr-only">Status: </span>
      {statusLabels[status]}
    </span>
  );
}
