import type { SkillGroup } from "@/types";

/** Skills are shown as grouped cards with tags. No proficiency percentages, by design. */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    icon: "code",
    description: "The languages I use to build, script and solve problems.",
    items: ["Python", "PHP", "JavaScript", "Java", "C", "C++"],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "layout",
    description: "Responsive, accessible interfaces for real users.",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "server",
    description: "Application logic, routing and REST-oriented services.",
    items: ["Python / Flask", "PHP", "Laravel", "REST-oriented development"],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "database",
    description: "Relational and document data modelling and management.",
    items: ["MySQL", "MariaDB", "PostgreSQL", "SQLite", "MongoDB"],
  },
  {
    id: "tools",
    title: "Tools & Environment",
    icon: "wrench",
    description: "Everyday tooling for development and delivery.",
    items: ["Git", "GitHub", "Linux / Ubuntu", "XAMPP", "VS Code"],
  },
  {
    id: "competencies",
    title: "Core Competencies",
    icon: "shield",
    description: "Engineering practices I apply across projects.",
    items: [
      "Database design",
      "Authentication & authorization",
      "Role-based access control (RBAC)",
      "Dashboard development",
      "System analysis & design",
      "Application security",
      "Responsive web development",
      "Technical documentation",
    ],
  },
];
