import { skillGroups } from "@/data/skills";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      description="The tools I use, grouped by what I use them for."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <li key={g.id}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <article className="card h-full p-6">
                <h3 className="text-h3 font-semibold">{g.title}</h3>
                <p className="mt-3 text-sm text-muted">{g.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${g.title} skills`}>
                  {g.items.map((s) => (
                    <li key={s}>
                      <Tag>{s}</Tag>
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
