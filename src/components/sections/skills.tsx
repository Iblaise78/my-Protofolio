import { skillGroups } from "@/data/skills";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical Skills"
      title="A practical, full-stack toolkit"
      description="Grouped by how I use them. These are the technologies behind the projects in this portfolio."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <li key={g.id}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <article className="card group h-full p-6 transition-colors duration-(--duration-base) hover:border-line-strong">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary">
                    <Icon name={g.icon} className="size-5" />
                  </span>
                  <h3 className="text-h3 font-semibold">{g.title}</h3>
                </div>
                <p className="mt-3 text-sm text-muted">{g.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${g.title} skills`}>
                  {g.items.map((s) => (
                    <li key={s}>
                      <Tag className="text-[0.78rem]">{s}</Tag>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
