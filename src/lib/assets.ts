import "server-only";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = path.join(process.cwd(), "public");

export interface ResolvedImage {
  src: string;
  exists: boolean;
  width: number;
  height: number;
  blurDataURL?: string;
}

const cache = new Map<string, Promise<ResolvedImage>>();

function toFsPath(publicSrc: string) {
  return path.join(PUBLIC_DIR, decodeURIComponent(publicSrc).replace(/^\/+/, ""));
}

/** True when a file exists under /public (e.g. a CV or certificate). */
export function publicFileExists(publicSrc: string): boolean {
  try {
    return fs.statSync(toFsPath(publicSrc)).isFile();
  } catch {
    return false;
  }
}

/**
 * Resolves a local image: whether it exists, its intrinsic size, and a tiny blur
 * placeholder generated with sharp. Missing files resolve to `exists: false`
 * so the UI can show a clearly labelled placeholder instead.
 */
export function resolveImage(src: string): Promise<ResolvedImage> {
  const hit = cache.get(src);
  if (hit) return hit;
  const job = (async (): Promise<ResolvedImage> => {
    const fsPath = toFsPath(src);
    if (!publicFileExists(src)) return { src, exists: false, width: 1600, height: 1000 };
    try {
      const img = sharp(fsPath);
      const meta = await img.metadata();
      const buf = await img.resize(16, 10, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
      return {
        src,
        exists: true,
        width: meta.width ?? 1600,
        height: meta.height ?? 1000,
        blurDataURL: `data:image/webp;base64,${buf.toString("base64")}`,
      };
    } catch {
      return { src, exists: true, width: 1600, height: 1000 };
    }
  })();
  // Only cache files that exist, so newly added images show up without a restart.
  job.then((r) => r.exists && cache.set(src, job));
  return job;
}
