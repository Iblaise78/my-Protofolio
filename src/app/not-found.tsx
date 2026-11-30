import type { Metadata } from "next";
import { ArrowLeft, FolderKanban } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80dvh] items-center overflow-hidden pt-24">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />
      <div className="container-page text-center">
        <p className="font-mono text-sm text-primary">Error 404</p>
        <h1 className="mt-4 text-display font-bold">
          <span className="text-gradient">Lost route.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted">
          This page doesn&apos;t exist or has moved. Try the home page or browse the projects.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <LinkButton href="/" size="lg">
            <ArrowLeft aria-hidden="true" className="size-4" /> Back to home
          </LinkButton>
          <LinkButton href="/projects" variant="secondary" size="lg">
            <FolderKanban aria-hidden="true" className="size-4" /> View projects
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
