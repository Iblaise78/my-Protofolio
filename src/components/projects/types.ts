import type { Project } from "@/types";
import type { ResolvedImage } from "@/lib/assets";

export interface ProjectWithCover {
  project: Project;
  cover: ResolvedImage;
}

export interface GalleryImage extends ResolvedImage {
  alt: string;
  caption?: string;
  type: "dashboard" | "feature" | "interface";
}
