import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Clearly labelled placeholder: never a fake screenshot. */
export function ImagePlaceholder({ label, className, compact = false }: { label: string; className?: string; compact?: boolean }) {
  return (
    <div
      role="img"
      aria-label={`Screenshot placeholder: ${label}`}
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden bg-surface-2 text-center",
        className,
      )}
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-3 rounded-xl border border-dashed border-line-strong"
      />
      <ImageIcon aria-hidden="true" className={cn("relative text-subtle", compact ? "size-5" : "size-7")} strokeWidth={1.5} />
      <p className={cn("relative px-6 font-mono text-subtle", compact ? "text-[0.65rem]" : "text-xs")}>
        Screenshot placeholder: <span className="text-muted">{label}</span>
      </p>
    </div>
  );
}
