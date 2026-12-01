import { Clock } from "lucide-react";

export function ComingSoon({ label = "" }: { label?: string }) {
  return (
    <p className="inline-flex items-center gap-2 text-subtle text-sm text-subtle">
      <Clock aria-hidden="true" className="size-4" />
      {label}
    </p>
  );
}
