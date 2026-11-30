import type { GithubRepo } from "@/types";

/**
 * Repositories to feature, in display order. Matched by repo name.
 * Leave empty to show the most recently updated public, non-fork repos.
 */
export const featuredRepoNames: string[] = ["UNILAK-Project-Supervision", "pizzaflow", "codveda-task-manager"];

/** Optional description overrides (used when a repo's GitHub description is empty or inaccurate). */
export const repoDescriptionOverrides: Record<string, string> = {
  "UNILAK-Project-Supervision": "Project Supervision and Monitoring System for UNILAK.",
  pizzaflow: "Full-stack pizza ordering and delivery application.",
  "codveda-task-manager": "Task manager application.",
};

/**
 * Static fallback shown when the GitHub API is unreachable or rate-limited.
 * These are real public repositories on github.com/Iblaise78. Keep the list in sync.
 */
export const fallbackRepos: GithubRepo[] = [
  { name: "UNILAK-Project-Supervision", description: repoDescriptionOverrides["UNILAK-Project-Supervision"] ?? null, url: "https://github.com/Iblaise78/UNILAK-Project-Supervision", stars: 0, languages: ["PHP"] },
  { name: "pizzaflow", description: repoDescriptionOverrides.pizzaflow ?? null, url: "https://github.com/Iblaise78/pizzaflow", homepage: "https://pizzaflow-client.vercel.app", stars: 0, languages: ["JavaScript"] },
  { name: "codveda-task-manager", description: repoDescriptionOverrides["codveda-task-manager"] ?? null, url: "https://github.com/Iblaise78/codveda-task-manager", stars: 0, languages: ["JavaScript"] },
];
