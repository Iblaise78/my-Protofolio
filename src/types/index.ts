/**
 * Shared content types. All site content lives in `src/data/*` and conforms to these.
 * Any string starting with "TODO:" is treated as missing content and rendered as
 * a neutral "Coming soon" state in the UI (see `isTodo` in `src/lib/utils.ts`).
 */

export type ProjectStatus = "completed" | "in-progress" | "prototype" | "academic" | "planned";

export type ProjectImageType = "dashboard" | "feature" | "interface";

export interface ProjectImage {
  /** Path under /public, e.g. "/images/projects/pizza-delivery/dashboard-overview.png" */
  src: string;
  alt: string;
  caption?: string;
  type: ProjectImageType;
}

export interface Project {
  slug: string;
  title: string;
  /** Used by the gallery filters. */
  category: string[];
  /** Single source of truth for the status badge. */
  status: ProjectStatus;
  /** Short description used on cards and in metadata. */
  summary: string;
  /** Optional longer overview for the detail page (one string per paragraph). Falls back to `summary`. */
  overview?: string[];
  /** "TODO:" if unknown. Separate paragraphs with a blank line ("\n\n"). */
  problem: string;
  /** Optional lead sentence shown above the objectives list (e.g. the main objective). */
  objectivesIntro?: string;
  objectives: string[];
  features: string[];
  technologies: string[];
  /** Summary of my role. "TODO:" if unknown. */
  role: string;
  /** Optional contributions under `role`: cards when items have `text`, a bullet list otherwise. */
  contributions?: { title: string; text?: string }[];
  coverImage: string;
  images: ProjectImage[];
  repoUrl?: string;
  liveUrl?: string;
  /** Shown on the home page when true. */
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: IconName;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  organization: string;
  role: string;
  location: string;
  /** Free-form period label, e.g. "2026 – Present". "TODO:" if unknown. */
  period: string;
  track: "business" | "engineering";
  description: string;
  responsibilities: string[];
  technologies: string[];
  projects: { name: string; url?: string; note?: string }[];
  achievements: string[];
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  location: string;
  period: string;
  areas: string[];
}

export type CertificationCategory =
  | "Internship Certificate"
  | "Software Development"
  | "Programming Course"
  | "Web Development Training";

export interface Certification {
  title: string;
  issuer: string;
  category: CertificationCategory;
  date: string;
  /** Optional image under /public/certificates/ */
  image?: string;
  /** Optional PDF under /public/certificates/ */
  pdf?: string;
  credentialUrl?: string;
}

export interface Service {
  title: string;
  icon: IconName;
  description: string;
}

export interface Achievement {
  title: string;
  description: string;
  category:
    | "Projects"
    | "Academic"
    | "Internship"
    | "Professional"
    | "Technical"
    | "Business Development";
  date?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organization?: string;
  /** Link to the source (e.g. a LinkedIn recommendation) for verifiability. */
  sourceUrl?: string;
}

export interface BusinessCapability {
  title: string;
  description: string;
  icon: IconName;
}

/** Names of icons available through `src/components/ui/icon.tsx`. */
export type IconName =
  | "code"
  | "layout"
  | "server"
  | "database"
  | "wrench"
  | "shield"
  | "search"
  | "file-search"
  | "file-text"
  | "clipboard-check"
  | "users"
  | "calendar"
  | "workflow"
  | "target"
  | "compass"
  | "message"
  | "shopping-cart"
  | "building"
  | "plug"
  | "network"
  | "life-buoy"
  | "book"
  | "layers"
  | "briefcase"
  | "graduation"
  | "award"
  | "rocket"
  | "lightbulb"
  | "globe"
  | "git"
  | "monitor";

export interface GithubRepo {
  name: string;
  description: string | null;
  url: string;
  homepage?: string | null;
  stars: number;
  languages: string[];
  updatedAt?: string;
}
