import type { Metadata } from "next";
import { ArrowLeft, FolderKanban } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="flex min-h-[80dvh] items-center pt-24">
      <div className="container-page text-center">
        <p className="text-sm text-muted">404</p>
        <h1 className="mt-4 text-h2 font-bold">Page not found</h1>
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
