import { achievements, interests } from "@/data/achievements";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function AchievementsInterests() {
  return (
    <Section id="achievements" title="Achievements and interests">
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <div className="card h-full p-6 sm:p-8">
            <h3 className="font-semibold text-fg">Achievements</h3>
            <ul className="mt-5 space-y-5">
              {achievements.map((a) => (
                <li key={a.title} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <span className="text-sm text-subtle">{a.category}</span>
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
            <h3 className="font-semibold text-fg">Professional interests</h3>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-muted marker:text-subtle">
              {interests.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
