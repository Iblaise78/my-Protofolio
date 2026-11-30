import { cn } from "@/lib/utils";

export function Tag({ children, tone = "neutral", className }: { children: React.ReactNode; tone?: "neutral" | "primary" | "secondary"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[0.72rem] leading-5",
        tone === "neutral" && "border-line bg-surface-2 text-muted",
        tone === "primary" && "border-transparent bg-primary-soft text-primary",
        tone === "secondary" && "border-transparent bg-secondary-soft text-secondary",
        className,
      )}
    >
      {children}
    </span>
  );
}
