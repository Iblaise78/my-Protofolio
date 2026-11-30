import { ArrowRight } from "lucide-react";
import { businessCapabilities, businessOrg, complementPairs } from "@/data/business";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export function BusinessDevelopment() {
  return (
    <Section
      id="business"
      index="03"
      tone="secondary"
      eyebrow={`${businessOrg.role} · ${businessOrg.name}`}
      title="BUSINESS DEVELOPMENT & STRATEGIC OPERATIONS"
      description="As a Business Development Officer, I work where opportunities, requirements and people meet. This work shapes how I build software: around what an organization actually needs."
      className="bg-surface/40"
    >
      <ol className="grid gap-px overflow-hidden rounded-(--radius-card) border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {businessCapabilities.map((c, i) => (
          <li key={c.title} className="bg-surface">
            <Reveal delay={(i % 5) * 0.04} className="h-full">
              <article className="group flex h-full flex-col p-5 transition-colors duration-(--duration-base) hover:bg-surface-2">
                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-lg bg-secondary-soft text-secondary">
                    <Icon name={c.icon} className="size-[18px]" />
                  </span>
                  <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 text-[0.95rem] leading-snug font-semibold text-fg">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <div className="card mt-14 overflow-hidden">
          <div className="grid gap-6 border-b border-line p-6 sm:p-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
            <div>
              <p className="eyebrow text-primary">Two disciplines, one approach</p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                How business development and software engineering complement each other
              </h3>
            </div>
            <p className="text-muted lg:text-right">
              Each business skill has an engineering counterpart. Together they produce solutions that are useful, adopted and easy to maintain.
            </p>
          </div>
          <div role="table" aria-label="How business and engineering skills combine">
            <div role="row" className="hidden grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 border-b border-line px-8 py-3 md:grid">
              <span role="columnheader" className="eyebrow text-secondary">Business development</span>
              <span aria-hidden="true" className="w-4" />
              <span role="columnheader" className="eyebrow text-primary">Software engineering</span>
              <span aria-hidden="true" className="w-4" />
              <span role="columnheader" className="eyebrow text-fg">Outcome</span>
            </div>
            {complementPairs.map((p) => (
              <div
                role="row"
                key={p.business}
                className="grid gap-2 border-b border-line px-6 py-5 last:border-b-0 sm:px-8 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center md:gap-4"
              >
                <span role="cell" className="flex items-center gap-2.5 text-sm font-medium text-fg">
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-secondary" />
                  {p.business}
                </span>
                <span aria-hidden="true" className="hidden text-subtle md:block">+</span>
                <span role="cell" className="flex items-center gap-2.5 text-sm font-medium text-fg">
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary" />
                  {p.engineering}
                </span>
                <ArrowRight aria-hidden="true" className="hidden size-4 text-subtle md:block" />
                <span role="cell" className="text-sm text-muted md:text-fg">
                  <span className="md:hidden">→ </span>
                  {p.outcome}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
