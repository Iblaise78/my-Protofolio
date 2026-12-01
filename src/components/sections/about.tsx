import { about } from "@/data/site";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <p className="text-xl leading-snug text-fg sm:text-2xl">{about.lead}</p>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted sm:text-[1.05rem]">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card p-6 sm:p-8">
            <h3 className="font-semibold text-fg">How I work</h3>
            <ol className="mt-5 list-decimal space-y-5 pl-5 marker:text-muted">
              {about.approach.map((step) => (
                <li key={step.title}>
                  <p className="font-medium text-fg">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <h3 className="font-semibold text-fg">Career goal</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{about.objective}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
