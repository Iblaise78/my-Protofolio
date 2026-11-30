import Link from "next/link";
import { Mail } from "lucide-react";
import { navItems, site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { BackToTop } from "./back-to-top";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line bg-surface">
      <div className="container-page py-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">{site.name}</p>
            <p className="mt-2 text-sm text-muted">{site.titles.join(" · ")}</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">{site.brandLine}</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-4 text-subtle">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/projects" className="text-muted transition-colors hover:text-fg">
                  All projects
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4 text-subtle">Connect</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-muted hover:text-fg">
                  <Mail aria-hidden="true" className="size-4" /> {site.email}
                </a>
              </li>
              <li>
                <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-fg">
                  <LinkedinIcon className="size-4" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-fg">
                  <GithubIcon className="size-4" /> GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-subtle">
            © {year} {site.name}. All rights reserved.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
