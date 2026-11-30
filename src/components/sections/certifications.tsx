import Image from "next/image";
import { Award, FileDown, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import { publicFileExists, resolveImage } from "@/lib/assets";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";

/** Renders only certificates present in the data file; shows an "in progress" note when empty. */
export async function CertificationList() {
  if (certifications.length === 0) {
    return (
      <Reveal>
        <div className="card flex h-full flex-col justify-center p-6 sm:p-8">
          <span className="grid size-12 place-items-center rounded-xl bg-secondary-soft text-secondary">
            <Award aria-hidden="true" className="size-6" strokeWidth={1.75} />
          </span>
          <h3 className="mt-5 font-display text-xl font-semibold">Certifications &amp; professional development</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            I&apos;m currently compiling my internship certificates and training records. They&apos;ll appear here soon.
          </p>
        </div>
      </Reveal>
    );
  }

  const items = await Promise.all(
    certifications.map(async (c) => ({
      ...c,
      img: c.image ? await resolveImage(c.image) : undefined,
      hasPdf: c.pdf ? publicFileExists(c.pdf) : false,
    })),
  );

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((c) => (
        <li key={c.title}>
          <article className="card h-full overflow-hidden">
            {c.img?.exists && (
              <div className="relative aspect-[4/3] border-b border-line bg-surface-2">
                <Image src={c.img.src} alt={`${c.title} certificate`} fill sizes="(min-width: 640px) 25vw, 100vw" placeholder={c.img.blurDataURL ? "blur" : "empty"} blurDataURL={c.img.blurDataURL} className="object-contain p-2" />
              </div>
            )}
            <div className="p-5">
              <Tag tone="secondary">{c.category}</Tag>
              <h3 className="mt-3 font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.issuer} · {c.date}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                {c.hasPdf && c.pdf && (
                  <a href={c.pdf} download className="inline-flex items-center gap-1.5 text-primary hover:underline">
                    <FileDown aria-hidden="true" className="size-4" /> Download PDF
                  </a>
                )}
                {c.credentialUrl && (
                  <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                    <ExternalLink aria-hidden="true" className="size-4" /> Verify credential
                  </a>
                )}
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
