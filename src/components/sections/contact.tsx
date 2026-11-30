import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { ContactForm } from "./contact-form";

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: <Mail aria-hidden="true" className="size-[18px]" /> },
  { label: "Phone", value: site.phone, href: site.phoneHref, icon: <Phone aria-hidden="true" className="size-[18px]" /> },
  { label: "Location", value: site.location, icon: <MapPin aria-hidden="true" className="size-[18px]" /> },
  { label: "LinkedIn", value: "impoze-blaise", href: site.social.linkedin, external: true, icon: <LinkedinIcon className="size-[17px]" /> },
  { label: "GitHub", value: site.social.githubUsername, href: site.social.github, external: true, icon: <GithubIcon className="size-[18px]" /> },
];

export function Contact() {
  return (
    <Section
      id="contact"
      index="10"
      eyebrow="Contact"
      title={<>Let&apos;s build something <span className="text-gradient">useful</span></>}
      description="Whether it's a role, a project or a partnership, I'd like to hear about it. I usually reply by email."
    >
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <ul className="card divide-y divide-line">
            {channels.map((c) => {
              const inner = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-primary">{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.7rem] tracking-wider text-subtle uppercase">{c.label}</span>
                    <span className="block truncate text-fg">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-4 px-5 py-4 transition-colors first:rounded-t-(--radius-card) hover:bg-surface-2"
                    >
                      {inner}
                      {c.external && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 px-5 py-4">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <ContactForm email={site.email} />
        </Reveal>
      </div>
    </Section>
  );
}
