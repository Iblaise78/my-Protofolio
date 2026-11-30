"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "./types";

const typeLabel: Record<GalleryImage["type"], string> = {
  dashboard: "Dashboard",
  feature: "Key functionality",
  interface: "Interface",
};

/** Screenshot grid with a keyboard-accessible full-screen lightbox (Esc, ←/→, Tab-trapped). */
export function ScreenshotGallery({ images }: { images: GalleryImage[] }) {
  const viewable = images.filter((i) => i.exists);
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    triggerRef.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + viewable.length) % viewable.length)),
    [viewable.length],
  );

  useEffect(() => {
    if (index === null) return;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLButtonElement>("[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab" && dialog) {
        const f = Array.from(dialog.querySelectorAll<HTMLElement>("button"));
        const first = f[0];
        const last = f[f.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  const current = index !== null ? viewable[index] : undefined;

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {images.map((img, i) => {
          const vIndex = viewable.indexOf(img);
          const label = img.caption ?? typeLabel[img.type];
          return (
            <li key={img.src} className={cn((i === 0 || (i === images.length - 1 && (images.length - 1) % 2 === 1)) && "sm:col-span-2")}>
              <figure>
                <div className={cn("relative overflow-hidden rounded-xl border border-line", "aspect-[2/1]")}>
                  {img.exists ? (
                    <button
                      type="button"
                      className="group absolute inset-0 block w-full"
                      onClick={(e) => {
                        triggerRef.current = e.currentTarget;
                        setIndex(vIndex);
                      }}
                      aria-label={`Open full-screen preview: ${img.alt}`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(min-width: 1024px) 66vw, 100vw"
                        placeholder={img.blurDataURL ? "blur" : "empty"}
                        blurDataURL={img.blurDataURL}
                        className="object-cover object-top transition-transform duration-(--duration-slow) group-hover:scale-[1.02]"
                      />
                      <span className="glass absolute right-3 bottom-3 grid size-9 place-items-center rounded-full opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Maximize2 aria-hidden="true" className="size-4" />
                      </span>
                    </button>
                  ) : (
                    <ImagePlaceholder label={label} />
                  )}
                </div>
                <figcaption className="mt-2 flex items-baseline gap-2 text-xs text-subtle">
                  <span className="shrink-0 font-mono tracking-wider uppercase">{typeLabel[img.type]}</span>
                  {img.caption && img.caption !== typeLabel[img.type] && <span>· {img.caption}</span>}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>

      {current && index !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot ${index + 1} of ${viewable.length}: ${current.alt}`}
          className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="flex items-center justify-between p-4 text-white/80">
            <p className="font-mono text-xs">
              {index + 1} / {viewable.length}
              <span className="ml-3 hidden sm:inline">{current.caption ?? current.alt}</span>
            </p>
            <button type="button" data-autofocus onClick={close} className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close preview (Esc)">
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
            <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain p-4 sm:p-10" />
          </div>
          {viewable.length > 1 && (
            <div className="flex justify-center gap-3 p-4">
              <button type="button" onClick={() => step(-1)} className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Previous screenshot (Left arrow)">
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" onClick={() => step(1)} className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Next screenshot (Right arrow)">
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
