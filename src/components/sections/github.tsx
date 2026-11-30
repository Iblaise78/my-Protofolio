import { ArrowUpRight, ExternalLink, Star } from "lucide-react";
import { getGithubRepos } from "@/lib/github";
import { site } from "@/data/site";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";
import { AnchorButton } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/brand-icons";

export async function GithubSection() {
  const { repos, source } = await getGithubRepos(6);
  return (
    <Section
      id="github"
      index="08"
      eyebrow="Open Source"
      title="On GitHub"
      description={<>Selected public repositories from <a className="text-primary hover:underline" href={site.social.github} target="_blank" rel="noopener noreferrer">github.com/{site.social.githubUsername}</a>.</>}
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {repos.map((r, i) => (
          <li key={r.name}>
            <Reveal delay={i * 0.05} className="h-full">
              <article className="card group relative flex h-full flex-col p-5 transition-colors hover:border-line-strong">
                <div className="flex items-center justify-between gap-3">
                  <GithubIcon className="size-5 text-muted" />
                  {r.stars > 0 && (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                      <Star aria-hidden="true" className="size-3.5" /> {r.stars}
                      <span className="sr-only">stars</span>
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-mono text-[0.95rem] font-semibold break-all text-fg">
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                    {r.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.description ?? "No description provided."}</p>
                <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Languages">
                    {r.languages.map((l) => (
                      <li key={l}><Tag>{l}</Tag></li>
                    ))}
                  </ul>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-subtle group-hover:text-primary" />
                </div>
                {r.homepage && (
                  <a href={r.homepage} target="_blank" rel="noopener noreferrer" className="relative z-10 mt-4 inline-flex items-center gap-1.5 self-start text-sm text-primary hover:underline">
                    <ExternalLink aria-hidden="true" className="size-3.5" /> Live demo
                    <span className="sr-only">for {r.name} (opens in a new tab)</span>
                  </a>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs text-subtle">
          {source === "live" ? "Synced from the GitHub API" : "Showing a saved list (the GitHub API is unavailable right now)"}
        </p>
        <AnchorButton href={site.social.github} target="_blank" rel="noopener noreferrer" variant="secondary">
          <GithubIcon className="size-4" /> View GitHub profile
        </AnchorButton>
      </div>
    </Section>
  );
}
