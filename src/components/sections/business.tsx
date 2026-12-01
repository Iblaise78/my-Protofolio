import { businessCapabilities, businessOrg } from "@/data/business";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function BusinessDevelopment() {
  return (
    <Section
      id="business"
      title="Business development"
      description={`I'm a ${businessOrg.role} at ${businessOrg.name}. I work where opportunities, requirements and people meet, and that shapes how I build software: around what an organization actually needs.`}
      className="bg-surface/40"
    >
      <Reveal>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {businessCapabilities.map((c) => (
            <li key={c.title}>
              <h3 className="font-semibold text-fg">{c.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{c.description}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
