import { cn } from "@/lib/utils";

export function Tag({ children, tone = "neutral", className }: { children: React.ReactNode; tone?: "neutral" | "primary" | "secondary"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-2 py-0.5 text-xs leading-5",
        tone === "neutral" && "border-line bg-surface-2 text-muted",
        tone !== "neutral" && "border-line bg-transparent text-fg",
        className,
      )}
    >
      {children}
    </span>
  );
}
