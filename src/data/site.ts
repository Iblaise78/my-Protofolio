/**
 * Identity & global site settings. Edit here — components read from this file.
 */
export const site = {
  name: "Blaise Impoze",
  shortName: "Blaise Impoze",
  initials: "BI",
  titles: [
    "Software Engineer",
    "Full-Stack Web Developer",
    "Business Development Officer",
    "ICT Professional",
  ],
  brandLine: "Engineering Digital Solutions. Supporting Business Growth. Driving Innovation.",
  intro:
    "I build database-driven applications and web-based information systems, and I work in business development. I look at every problem from both sides: how the system should work, and what the organization actually needs from it.",
  location: "Kigali, Rwanda",
  email: "blaiseimpoze78@gmail.com",
  phone: "+250 787 843 436",
  phoneHref: "tel:+250787843436",
  social: {
    linkedin: "https://www.linkedin.com/in/impoze-blaise-9b7b18322/",
    github: "https://github.com/Iblaise78",
    githubUsername: "Iblaise78",
  },
  /**
   * Profile photo. Place the file at public/images/profile/blaise-impoze.jpg
   * TODO: supply profile photo (square, at least 800×800).
   */
  profileImage: "/images/profile/blaise-impoze.jpg",
  /**
   * Downloadable CV. Place the file at public/documents/Blaise-Impoze-CV.pdf
   * TODO: supply CV PDF. Until it exists, the button falls back to "Request CV" (mailto).
   */
  cvPath: "/documents/Blaise-Impoze-CV.pdf",
  /** Production URL. Override with NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://blaise-impoze.vercel.app").replace(/\/$/, ""),
  description:
    "Blaise Impoze: Software Engineer, Full-Stack Web Developer, Business Development Officer and ICT Professional based in Kigali, Rwanda.",
} as const;

export const navItems = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Business", href: "/#business" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
] as const;

export const about = {
  lead: "I build software with a business problem in mind, and I read business problems with an engineer's eye.",
  paragraphs: [
    "I am a Software Engineer, Full-Stack Web Developer, Business Development Officer and ICT Professional. I care about technology, innovation and business growth. Because my experience covers both software engineering and business development, I look at a problem from the technical side and the business side at once.",
    "On the engineering side, I build database-driven applications, web-based information systems and digital tools that make operations more efficient and solve real problems. I work across the stack, covering database design, authentication and role-based access, backend logic, dashboards and responsive interfaces.",
    "At Stylos Consults Co. Ltd, I work in business development. That means researching opportunities, preparing proposals and tenders, writing technical documentation and coordinating stakeholders. This work taught me how organizations decide, what a requirement really asks for, and how to communicate clearly under deadlines.",
  ],
  approach: [
    {
      title: "Understand the operation",
      text: "Start with the process, the people involved and what success looks like, before writing any code.",
    },
    {
      title: "Design the system",
      text: "Turn requirements into data models, access rules and workflows that stay simple to maintain.",
    },
    {
      title: "Deliver and document",
      text: "Ship working software with clear documentation so the solution can be used, supported and grown.",
    },
  ],
  objective:
    "My goal is to grow as a software engineer who can connect technology and business: building scalable, secure and sustainable solutions, and helping organizations through digital transformation.",
} as const;
