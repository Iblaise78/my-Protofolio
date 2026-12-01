import Image from "next/image";
import { Award, FileDown, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import { publicFileExists, resolveImage } from "@/lib/assets";
import { Reveal } from "@/components/ui/reveal";

/** Renders only certificates present in the data file; shows an "in progress" note when empty. */
export async function CertificationList() {
  if (certifications.length === 0) {
    return (
      <Reveal>
        <div className="card flex h-full flex-col justify-center p-6 sm:p-8">
          <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
            <Award aria-hidden="true" className="size-5 text-muted" strokeWidth={1.75} />Certifications &amp; professional development</h3>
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
              <p className="text-sm text-subtle">{c.category}</p>
              <h3 className="mt-1 font-semibold">{c.title}</h3>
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
