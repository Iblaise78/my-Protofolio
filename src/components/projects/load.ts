import "server-only";
import type { Project } from "@/types";
import { resolveImage } from "@/lib/assets";
import type { GalleryImage, ProjectWithCover } from "./types";

export async function withCovers(list: Project[]): Promise<ProjectWithCover[]> {
  return Promise.all(list.map(async (project) => ({ project, cover: await resolveImage(project.coverImage) })));
}

export async function galleryImages(project: Project): Promise<GalleryImage[]> {
  return Promise.all(
    project.images.map(async (img) => ({ ...(await resolveImage(img.src)), alt: img.alt, caption: img.caption, type: img.type })),
  );
}
