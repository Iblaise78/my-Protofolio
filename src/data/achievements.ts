import type { Achievement } from "@/types";
import { projects } from "./projects";

/** Editable entries only. Do not add numbers that cannot be verified. */
export const achievements: Achievement[] = [
  {
    title: `${projects.length} software projects in my portfolio`,
    description: "Information systems, e-commerce platforms, a network monitoring dashboard and full-stack applications.",
    category: "Projects",
  },
  {
    title: "Software Engineering studies at UNILAK",
    description: "Bachelor's programme covering software engineering, databases, system analysis and HCI.",
    category: "Academic",
  },
  {
    title: "Full-Stack Development Internship",
    description: "Internship at Codveda Technologies.",
    category: "Internship",
  },
  {
    title: "Business Development Officer at Stylos Consults",
    description: "Supporting opportunity research, proposals and stakeholder coordination.",
    category: "Business Development",
    date: "2026 – Present",
  },
  // TODO: add technical accomplishments and academic milestones (verifiable only).
];

export const interests: string[] = [
  "Software Engineering",
  "Digital Transformation",
  "Full-Stack Development",
  "Database-Driven Applications",
  "Enterprise Information Systems",
  "Business Development",
  "Technology & Innovation",
  "ICT Solutions",
  "Open-Source Development",
];
