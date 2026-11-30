import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { publicFileExists, resolveImage } from "@/lib/assets";
import { AnchorButton, LinkButton } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { HeroBackground } from "./hero-background";

export async function Hero() {
  const photo = await resolveImage(site.profileImage);
  const hasCv = publicFileExists(site.cvPath);
  const [l1, l2, l3] = site.brandLine.split(/(?<=\.)\s+/);

  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <HeroBackground />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
        <div>
          <Reveal>
            <p className="eyebrow mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-muted backdrop-blur">
              <MapPin aria-hidden="true" className="size-3.5 text-secondary" />
              {site.location}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 id="hero-heading" className="text-display font-bold uppercase">
              <span className="block">Blaise</span>
              <span className="text-gradient block">Impoze</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 flex flex-col gap-y-1 font-mono sm:flex-row sm:flex-wrap sm:gap-x-3 text-[0.72rem] tracking-[0.12em] text-muted uppercase sm:text-xs">
              {site.titles.map((t, i) => (
                <span key={t} className="inline-flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true" className="hidden text-line-strong sm:inline">|</span>}
                  {t}
                </span>
              ))}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 font-display text-xl leading-snug font-medium sm:text-2xl">
              <span className="text-primary">{l1}</span> <span className="text-secondary">{l2}</span>{" "}
              <span className="text-fg">{l3}</span>
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{site.intro}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {hasCv ? (
                <AnchorButton href={site.cvPath} download size="lg">
                  <Download aria-hidden="true" className="size-4" /> Download CV
                </AnchorButton>
              ) : (
                <AnchorButton
                  href={`mailto:${site.email}?subject=${encodeURIComponent("CV request")}`}
                  size="lg"
                  title="The CV file is not uploaded yet, so this opens an email request"
                >
                  <Download aria-hidden="true" className="size-4" /> Request CV
                </AnchorButton>
              )}
              <LinkButton href="/#projects" variant="secondary" size="lg">
                Explore My Work
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </LinkButton>
              <LinkButton href="/#contact" variant="ghost" size="lg">
                <Mail aria-hidden="true" className="size-4" /> Contact Me
              </LinkButton>
            </div>
            <div className="mt-8 flex items-center gap-2">
              <a href={site.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg">
                <GithubIcon className="size-[18px]" />
              </a>
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg">
                <LinkedinIcon className="size-[17px]" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Portrait + two-discipline card */}
        <Reveal delay={0.15} className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-px rounded-[1.6rem] bg-[linear-gradient(140deg,var(--primary),transparent_40%,transparent_60%,var(--secondary))] opacity-50" />
            <div className="card relative overflow-hidden rounded-[1.5rem] p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem] bg-surface-2">
                {photo.exists ? (
                  <Image
                    src={photo.src}
                    alt={`Portrait of ${site.name}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    placeholder={photo.blurDataURL ? "blur" : "empty"}
                    blurDataURL={photo.blurDataURL}
                    className="object-cover object-[50%_20%]"
                  />
                ) : (
                  <div role="img" aria-label="Profile photo placeholder" className="flex h-full flex-col items-center justify-center gap-4">
                    <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-80" />
                    <span aria-hidden="true" className="relative font-display text-7xl font-bold text-gradient">{site.initials}</span>
                    <span className="relative font-mono text-xs text-subtle">Profile photo placeholder</span>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 pt-3">
                <div className="rounded-xl bg-primary-soft px-3 py-2.5">
                  <p className="eyebrow text-[0.62rem] text-primary">Engineering</p>
                  <p className="mt-0.5 text-sm font-medium text-fg">Full-stack systems</p>
                </div>
                <div className="rounded-xl bg-secondary-soft px-3 py-2.5">
                  <p className="eyebrow text-[0.62rem] text-secondary">Business</p>
                  <p className="mt-0.5 text-sm font-medium text-fg">Growth &amp; operations</p>
                </div>
              </div>
            </div>
            <div className="glass absolute -top-4 -left-4 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-lift sm:flex">
              <span className="font-display text-2xl font-semibold text-fg">{projects.length}</span>
              <span className="text-xs leading-tight text-muted">portfolio
                <br />projects
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
