import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Tag } from "@/components/ui/tag";
import type { ProjectWithCover } from "./types";

export function ProjectCard({ project, cover, headingLevel = "h3" }: ProjectWithCover & { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const shown = project.technologies.slice(0, 4);
  const extra = project.technologies.length - shown.length;
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-[border-color,transform,box-shadow] duration-(--duration-base) ease-(--ease-out-expo) hover:-translate-y-1 hover:border-line-strong hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        {cover.exists ? (
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            placeholder={cover.blurDataURL ? "blur" : "empty"}
            blurDataURL={cover.blurDataURL}
            className="object-cover transition-transform duration-(--duration-slow) ease-(--ease-out-expo) group-hover:scale-[1.03]"
          />
        ) : (
          <ImagePlaceholder label="Project cover" compact />
        )}
        <StatusBadge status={project.status} className="glass absolute top-3 left-3 border-0" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[0.7rem] tracking-wider text-subtle uppercase">{project.category.join(" · ")}</p>
        <Heading className="mt-2 text-[1.05rem] leading-snug font-semibold text-fg">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {project.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {shown.length ? (
              shown.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))
            ) : (
              <li>
                <Tag>Stack coming soon</Tag>
              </li>
            )}
            {extra > 0 && (
              <li>
                <Tag>+{extra}</Tag>
              </li>
            )}
          </ul>
          <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-subtle transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
        </div>
      </div>
      {/* Visible focus ring for the stretched link */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-(--radius-card) ring-primary ring-offset-2 ring-offset-bg group-has-[a:focus-visible]:ring-2" />
    </article>
  );
}
