import type { BusinessCapability } from "@/types";

export const businessOrg = {
  name: "Stylos Consults Co. Ltd",
  role: "Business Development Officer (BDO)",
};

export const businessCapabilities: BusinessCapability[] = [
  { title: "Business development & opportunity identification", icon: "target", description: "Finding and qualifying opportunities that fit the organization's strengths and strategy." },
  { title: "Tender & consultancy opportunity research", icon: "search", description: "Tracking tenders and consultancy calls, and screening them against eligibility and capacity." },
  { title: "Technical proposal preparation", icon: "file-text", description: "Structuring and writing clear, compliant technical proposals." },
  { title: "Terms of Reference (ToR) analysis", icon: "file-search", description: "Breaking ToRs down into requirements, deliverables, risks and evaluation criteria." },
  { title: "Consultant CV assessment & qualification matching", icon: "clipboard-check", description: "Checking consultant profiles against the qualifications and experience a role requires." },
  { title: "Proposal methodology development support", icon: "compass", description: "Helping shape the approach, work plan and methodology sections of proposals." },
  { title: "Professional documentation & reporting", icon: "book", description: "Producing well-organized documents and reports for internal and external audiences." },
  { title: "Stakeholder communication & coordination", icon: "message", description: "Keeping consultants, partners and internal teams aligned and informed." },
  { title: "Project scheduling & operational coordination", icon: "calendar", description: "Planning timelines and coordinating tasks so submissions and deliverables land on time." },
  { title: "Organizational & business process support", icon: "workflow", description: "Supporting the internal processes that keep business operations running smoothly." },
];

/** How the two disciplines reinforce each other. */
export const complementPairs = [
  { business: "ToR & requirements analysis", engineering: "System analysis & design", outcome: "Solutions scoped to what is actually needed" },
  { business: "Proposal & technical documentation", engineering: "Clear technical documentation", outcome: "Work that others can evaluate, use and maintain" },
  { business: "Stakeholder coordination", engineering: "User-centred interfaces & dashboards", outcome: "Systems people adopt" },
  { business: "Process & operations support", engineering: "Database-driven information systems", outcome: "Operations that are more efficient and easier to track" },
];
