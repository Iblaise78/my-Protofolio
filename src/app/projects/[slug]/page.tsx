import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getProject, projects, statusLabels } from "@/data/projects";
import { resolveImage } from "@/lib/assets";
import { isTodo, realItems } from "@/lib/utils";
import { galleryImages } from "@/components/projects/load";
import { ScreenshotGallery } from "@/components/projects/screenshot-gallery";
import { StatusBadge } from "@/components/ui/status-badge";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { ComingSoon } from "@/components/ui/coming-soon";
import { Tag } from "@/components/ui/tag";
import { AnchorButton } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/brand-icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.title} | Blaise Impoze`, description: project.summary, url: `/projects/${project.slug}`, type: "article" },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-8">
      <h2 className="eyebrow mb-4 text-primary">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  const real = realItems(items);
  const pending = real.length < items.length;
  return (
    <>
      {real.length > 0 && (
        <ul className="space-y-2.5">
          {real.map((i) => (
            <li key={i} className="flex gap-3 text-fg">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-secondary" />
              {i}
            </li>
          ))}
        </ul>
      )}
      {pending && <div className={real.length ? "mt-4" : ""}><ComingSoon label={real.length ? "More details coming soon" : "Details coming soon"} /></div>}
    </>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const [cover, images] = await Promise.all([resolveImage(project.coverImage), galleryImages(project)]);
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length]!;
  const next = projects[(idx + 1) % projects.length]!;

  return (
    <article className="pt-28 pb-24 sm:pt-36">
      <div className="container-page">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
          <ArrowLeft aria-hidden="true" className="size-4" /> All projects
        </Link>

        <header className="mt-8 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="font-mono text-xs tracking-wider text-subtle uppercase">{project.category.join(" · ")}</span>
          </div>
          <h1 className="mt-5 font-display text-[clamp(2rem,1.3rem+3vw,3.75rem)] leading-[1.05] font-semibold tracking-tight">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.repoUrl && (
              <AnchorButton href={project.repoUrl} target="_blank" rel="noopener noreferrer" variant="secondary">
                <GithubIcon className="size-4" /> View source<span className="sr-only"> on GitHub (opens in a new tab)</span>
              </AnchorButton>
            )}
            {project.liveUrl && (
              <AnchorButton href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink aria-hidden="true" className="size-4" /> Live demo<span className="sr-only"> (opens in a new tab)</span>
              </AnchorButton>
            )}
          </div>
        </header>

        <div className="relative mt-12 aspect-[16/8] overflow-hidden rounded-(--radius-card) border border-line">
          {cover.exists ? (
            <Image src={cover.src} alt={`${project.title} cover`} fill priority sizes="(min-width: 1216px) 1152px, 100vw" placeholder={cover.blurDataURL ? "blur" : "empty"} blurDataURL={cover.blurDataURL} className="object-cover" />
          ) : (
            <ImagePlaceholder label="Project cover" />
          )}
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div className="space-y-10">
            <Block title="Overview">
              {project.overview?.length ? (
                <div className="space-y-4">
                  {project.overview.map((p, i) => (
                    <p key={i} className={i === 0 ? "text-lg leading-relaxed text-fg" : "leading-relaxed text-muted"}>
                      {p}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="text-lg leading-relaxed text-fg">{project.summary}</p>
              )}
            </Block>
            <Block title="Problem statement">
              {isTodo(project.problem) ? (
                <ComingSoon />
              ) : (
                <div className="space-y-4">
                  {project.problem.split(/\n\s*\n/).map((p, i) => (
                    <p key={i} className="leading-relaxed text-fg">
                      {p.trim()}
                    </p>
                  ))}
                </div>
              )}
            </Block>
            <Block title="Objectives">
              {project.objectivesIntro && <p className="mb-5 leading-relaxed text-fg">{project.objectivesIntro}</p>}
              <List items={project.objectives} />
            </Block>
            <Block title="Key features">
              <List items={project.features} />
            </Block>
            <Block title="My role & contributions">
              {isTodo(project.role) ? (
                <ComingSoon />
              ) : (
                <p className="leading-relaxed text-fg">{project.role}</p>
              )}
              {project.contributions?.length && project.contributions.every((c) => !c.text) ? (
                <div className="mt-5">
                  <List items={project.contributions.map((c) => c.title)} />
                </div>
              ) : project.contributions?.length ? (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.contributions.map((c) => (
                    <li key={c.title} className="rounded-xl border border-line bg-surface p-4">
                      <p className="font-semibold text-fg">{c.title}</p>
                      {c.text && <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.text}</p>}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Block>
            <Block title="Screenshots">
              <ScreenshotGallery images={images} />
            </Block>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card space-y-6 p-6">
              <div>
                <h2 className="eyebrow text-subtle">Status</h2>
                <p className="mt-2 font-medium">{statusLabels[project.status]}</p>
              </div>
              <div>
                <h2 className="eyebrow text-subtle">Technologies</h2>
                {project.technologies.length ? (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <li key={t}><Tag tone="primary">{t}</Tag></li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-subtle">Coming soon</p>
                )}
              </div>
              <div>
                <h2 className="eyebrow text-subtle">Links</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    {project.repoUrl ? (
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">
                        <GithubIcon className="size-4" /> GitHub repository
                      </a>
                    ) : (
                      <span className="text-subtle">Repository: coming soon</span>
                    )}
                  </li>
                  <li>
                    {project.liveUrl ? (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">
                        <ExternalLink aria-hidden="true" className="size-4" /> Live demo
                      </a>
                    ) : (
                      <span className="text-subtle">No live demo available</span>
                    )}
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>

        <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
          <Link href={`/projects/${prev.slug}`} className="card group p-5 transition-colors hover:border-line-strong">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-subtle"><ArrowLeft aria-hidden="true" className="size-3.5" /> Previous</span>
            <span className="mt-2 block font-semibold group-hover:text-primary">{prev.title}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="card group p-5 text-right transition-colors hover:border-line-strong">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-subtle">Next <ArrowRight aria-hidden="true" className="size-3.5" /></span>
            <span className="mt-2 block font-semibold group-hover:text-primary">{next.title}</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
