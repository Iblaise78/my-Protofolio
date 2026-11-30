import { Clock } from "lucide-react";

export function ComingSoon({ label = "" }: { label?: string }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-lg border border-dashed border-line-strong px-3 py-2 text-sm text-subtle">
      <Clock aria-hidden="true" className="size-4" />
      {label}
    </p>
  );
}
