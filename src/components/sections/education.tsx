import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";
import { isTodo } from "@/lib/utils";

/** Rendered inside the combined Education & Certifications section. */
export function EducationList() {
  return (
    <ul className="space-y-5">
      {education.map((e) => (
        <li key={e.institution}>
          <Reveal>
            <article className="card h-full p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <GraduationCap aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{e.degree}</h3>
                  <p className="mt-1 text-muted">
                    {e.institution} ({e.shortName}) · {e.location}
                  </p>
                  {!isTodo(e.period) && <p className="mt-1 font-mono text-xs text-subtle">{e.period}</p>}
                </div>
              </div>
              <p className="eyebrow mt-7 text-subtle">Academic areas</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {e.areas.map((a) => (
                  <li key={a}><Tag tone="primary">{a}</Tag></li>
                ))}
              </ul>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
