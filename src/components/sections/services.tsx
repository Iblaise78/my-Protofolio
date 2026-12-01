import { services } from "@/data/services";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function Services() {
  return (
    <Section
      id="services"
      title="Services"
      description="Full-stack engineering, information systems and ICT support for organizations that want technology to serve their operations."
      className="bg-surface/40"
    >
      <Reveal>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.title}>
              <h3 className="font-semibold text-fg">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.description}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
