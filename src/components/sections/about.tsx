import { about } from "@/data/site";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title={<>Where software engineering <span className="text-gradient">meets business</span></>}>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <p className="font-display text-2xl leading-snug font-medium text-fg sm:text-[1.7rem]">{about.lead}</p>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted sm:text-[1.05rem]">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card p-6 sm:p-8">
            <p className="eyebrow text-secondary">How I work</p>
            <ol className="mt-6 space-y-6">
              {about.approach.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[auto_1fr] gap-4">
                  <span className="grid size-9 place-items-center rounded-full border border-line font-mono text-xs text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-semibold text-fg">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 border-t border-line pt-6">
              <p className="eyebrow text-primary">Career objective</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{about.objective}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
