import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionProps {
  id: string;
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "primary" | "secondary";
}

/** Standard section shell: numbered eyebrow, h2 title, optional lede. */
export function Section({ id, index, eyebrow, title, description, children, className, tone = "primary" }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("relative py-20 sm:py-28", className)}>
      <div className="container-page">
        <Reveal>
          <header className="mb-12 max-w-3xl sm:mb-16">
            <p className={cn("eyebrow mb-4 flex items-center gap-3", tone === "primary" ? "text-primary" : "text-secondary")}>
              {index && <span className="text-subtle">{index}</span>}
              <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
              {eyebrow}
            </p>
            <h2 id={headingId} className="text-h2 font-semibold text-fg">
              {title}
            </h2>
            {description && <p className="mt-5 text-lg leading-relaxed text-muted">{description}</p>}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
