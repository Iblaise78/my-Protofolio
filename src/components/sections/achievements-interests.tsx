import { achievements, interests } from "@/data/achievements";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function AchievementsInterests() {
  return (
    <Section id="achievements" index="09" eyebrow="Milestones & Interests" title="Milestones so far, and where I'm heading">
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <div className="card h-full p-6 sm:p-8">
            <h3 className="eyebrow text-primary">Achievements</h3>
            <ul className="mt-6 divide-y divide-line">
              {achievements.map((a) => (
                <li key={a.title} className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <span className="font-mono text-xs tracking-wider text-subtle uppercase sm:pt-1">{a.category}</span>
                  <div>
                    <p className="font-semibold text-fg">{a.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {a.description}
                      {a.date && <span className="text-subtle"> · {a.date}</span>}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div id="interests" className="card h-full scroll-mt-24 p-6 sm:p-8">
            <h3 className="eyebrow text-secondary">Professional interests</h3>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {interests.map((t, i) => (
                <li
                  key={t}
                  className={
                    i % 3 === 0
                      ? "rounded-full bg-primary-soft px-4 py-2 text-sm text-primary"
                      : i % 3 === 1
                        ? "rounded-full bg-secondary-soft px-4 py-2 text-sm text-secondary"
                        : "rounded-full border border-line px-4 py-2 text-sm text-fg"
                  }
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
