import { services } from "@/data/services";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export function Services() {
  return (
    <Section
      id="services"
      index="07"
      eyebrow="Services"
      title="How I can help"
      description="Full-stack engineering, information systems and ICT support for organizations that want technology to serve their operations."
      className="bg-surface/40"
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={(i % 5) * 0.04} className="h-full">
              <article className="card group h-full p-5 transition-colors duration-(--duration-base) hover:border-line-strong">
                <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface-2 text-primary transition-colors group-hover:border-transparent group-hover:bg-primary group-hover:text-on-primary">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <h3 className="mt-5 text-[0.95rem] leading-snug font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
