import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { publicFileExists, resolveImage } from "@/lib/assets";
import { AnchorButton, LinkButton } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";

export async function Hero() {
  const photo = await resolveImage(site.profileImage);
  const hasCv = publicFileExists(site.cvPath);

  return (
    <section aria-labelledby="hero-heading" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
        <div>
          <Reveal>
            <h1 id="hero-heading" className="text-display font-bold">
              Blaise Impoze
            </h1>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-5 text-lg text-fg sm:text-xl">
              {site.titles.join(", ")}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-muted">
              <MapPin aria-hidden="true" className="size-4" />
              {site.location}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{site.intro}</p>
          </Reveal>
          <Reveal delay={0.15}>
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
                See my projects
                <ArrowRight aria-hidden="true" className="size-4" />
              </LinkButton>
              <LinkButton href="/#contact" variant="ghost" size="lg">
                <Mail aria-hidden="true" className="size-4" /> Contact me
              </LinkButton>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm">
              <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-fg">
                <GithubIcon className="size-4" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-fg">
                <LinkedinIcon className="size-4" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto w-full max-w-xs lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-surface-2">
            {photo.exists ? (
              <Image
                src={photo.src}
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 25vw, 80vw"
                placeholder={photo.blurDataURL ? "blur" : "empty"}
                blurDataURL={photo.blurDataURL}
                className="object-cover object-[50%_20%]"
              />
            ) : (
              <div role="img" aria-label="Profile photo placeholder" className="flex h-full flex-col items-center justify-center gap-3">
                <span aria-hidden="true" className="font-display text-6xl font-bold text-muted">{site.initials}</span>
                <span className="text-xs text-subtle">Photo coming soon</span>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
