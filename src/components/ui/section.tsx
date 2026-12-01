import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionProps {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Standard section shell: h2 title and optional lede. */
export function Section({ id, title, description, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("relative py-20 sm:py-24", className)}>
      <div className="container-page">
        <Reveal>
          <header className="mb-10 max-w-3xl sm:mb-12">
            <h2 id={headingId} className="text-h2 font-semibold text-fg">
              {title}
            </h2>
            {description && <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
