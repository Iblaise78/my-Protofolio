import type { ProjectStatus } from "@/types";
import { statusLabels } from "@/data/projects";
import { cn } from "@/lib/utils";

const tones: Record<ProjectStatus, string> = {
  completed: "text-emerald-700 bg-emerald-500/10 dark:text-emerald-300",
  "in-progress": "text-amber-800 bg-amber-500/12 dark:text-amber-300",
  prototype: "text-secondary bg-secondary-soft",
  academic: "text-primary bg-primary-soft",
  planned: "text-muted bg-surface-3",
};

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", tones[status], className)}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      <span className="sr-only">Status: </span>
      {statusLabels[status]}
    </span>
  );
}
