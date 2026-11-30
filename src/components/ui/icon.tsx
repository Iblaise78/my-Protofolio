import {
  Award, BookOpen, Briefcase, Building2, CalendarClock, ClipboardCheck, CodeXml, Compass,
  Database, FileSearch, FileText, GitBranch, Globe, GraduationCap, Layers, LayoutTemplate,
  LifeBuoy, Lightbulb, MessagesSquare, Monitor, Network, Plug, Rocket, Search, Server,
  ShieldCheck, ShoppingCart, Target, Users, Workflow, Wrench, type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";
import type { IconName } from "@/types";

const map: Record<IconName, ComponentType<LucideProps>> = {
  code: CodeXml, layout: LayoutTemplate, server: Server, database: Database, wrench: Wrench,
  shield: ShieldCheck, search: Search, "file-search": FileSearch, "file-text": FileText,
  "clipboard-check": ClipboardCheck, users: Users, calendar: CalendarClock, workflow: Workflow,
  target: Target, compass: Compass, message: MessagesSquare, "shopping-cart": ShoppingCart,
  building: Building2, plug: Plug, network: Network, "life-buoy": LifeBuoy, book: BookOpen,
  layers: Layers, briefcase: Briefcase, graduation: GraduationCap, award: Award, rocket: Rocket,
  lightbulb: Lightbulb, globe: Globe, git: GitBranch, monitor: Monitor,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = map[name];
  return <Cmp aria-hidden="true" strokeWidth={1.75} {...props} />;
}
