import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

/** Hidden entirely when there are no real testimonials. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <Section id="testimonials" eyebrow="Testimonials" title="What people say">
      <ul className="grid gap-5 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <li key={t.name + i}>
            <Reveal delay={i * 0.05} className="h-full">
              <figure className="card h-full p-6 sm:p-8">
                <Quote aria-hidden="true" className="size-6 text-primary" />
                <blockquote className="mt-4 leading-relaxed text-fg">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-muted"> · {t.role}{t.organization && `, ${t.organization}`}</span>
                  {t.sourceUrl && (
                    <a href={t.sourceUrl} target="_blank" rel="noopener noreferrer" className="ml-2 text-primary hover:underline">Source</a>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
