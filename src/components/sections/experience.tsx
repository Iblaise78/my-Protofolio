import { ExternalLink } from "lucide-react";
import { experience } from "@/data/experience";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";
import { ComingSoon } from "@/components/ui/coming-soon";
import { cn, isTodo, realItems } from "@/lib/utils";

export function Experience() {
  return (
    <Section id="experience" index="05" eyebrow="Professional Experience" title="Experience across business and engineering">
      <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-10">
        {experience.map((job, i) => {
          const tone = job.track === "business" ? "secondary" : "primary";
          const resp = realItems(job.responsibilities);
          const tech = realItems(job.technologies);
          const achievements = realItems(job.achievements);
          return (
            <li key={job.organization} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-7 -left-[calc(1.5rem+5px)] size-2.5 rounded-full ring-4 ring-bg sm:-left-[calc(2.5rem+5px)]",
                  tone === "secondary" ? "bg-secondary" : "bg-primary",
                )}
              />
              <Reveal delay={i * 0.05}>
                <article className="card p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className={cn("eyebrow", tone === "secondary" ? "text-secondary" : "text-primary")}>
                        {job.track === "business" ? "Business Development" : "Software Engineering"}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold">{job.role}</h3>
                      <p className="mt-1 text-muted">
                        {job.organization}
                        {!isTodo(job.location) && <> · {job.location}</>}
                      </p>
                    </div>
                    <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                      {isTodo(job.period) ? "Dates coming soon" : job.period}
                    </span>
                  </div>
                  {!isTodo(job.description) && <p className="mt-5 leading-relaxed text-muted">{job.description}</p>}
                  {resp.length > 0 ? (
                    <ul className="mt-5 grid gap-x-6 gap-y-2 text-sm text-fg sm:grid-cols-2">
                      {resp.map((r) => (
                        <li key={r} className="flex gap-2.5">
                          <span aria-hidden="true" className={cn("mt-2 size-1 shrink-0 rounded-full", tone === "secondary" ? "bg-secondary" : "bg-primary")} />
                          {r}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="mt-5">
                      <ComingSoon label="Responsibilities and details coming soon" />
                    </div>
                  )}
                  {tech.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {tech.map((t) => (
                        <li key={t}><Tag>{t}</Tag></li>
                      ))}
                    </ul>
                  )}
                  {job.projects.length > 0 && (
                    <div className="mt-6 border-t border-line pt-5">
                      <p className="eyebrow text-subtle">Projects</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {job.projects.map((p) => (
                          <li key={p.name}>
                            {p.url ? (
                              <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 font-mono text-xs text-muted hover:border-line-strong hover:text-fg">
                                {p.name} <ExternalLink aria-hidden="true" className="size-3" />
                                <span className="sr-only">(opens in a new tab)</span>
                              </a>
                            ) : (
                              <Tag>{p.name}</Tag>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {achievements.length > 0 && (
                    <ul className="mt-5 list-disc space-y-1 pl-5 text-sm text-muted">
                      {achievements.map((a) => <li key={a}>{a}</li>)}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
