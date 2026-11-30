import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeScript } from "@/components/layout/theme-script";
import { MotionProvider } from "@/components/layout/motion-provider";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap", weight: ["500", "600", "700"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["400", "500"] });

const title = `${site.name} | Software Engineer & Business Development Officer`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: `${site.brandLine} ${site.description}`,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Blaise Impoze", "Software Engineer", "Full-Stack Web Developer", "Business Development Officer",
    "ICT Professional", "Kigali", "Rwanda", "PHP", "Laravel", "React", "Python", "Flask", "MySQL",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description: site.brandLine,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: site.brandLine },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0c11" },
    { media: "(prefers-color-scheme: light)", color: "#f6f5f1" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  jobTitle: site.titles,
  description: site.brandLine,
  address: { "@type": "PostalAddress", addressLocality: "Kigali", addressCountry: "RW" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Lay Adventists of Kigali (UNILAK)" },
  worksFor: { "@type": "Organization", name: "Stylos Consults Co. Ltd" },
  sameAs: [site.social.linkedin, site.social.github],
  knowsAbout: ["Software Engineering", "Full-Stack Web Development", "Business Development", "Database Design", "ICT Solutions"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${sora.variable} ${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[200] -translate-y-20 rounded-full bg-primary px-4 py-2 text-sm font-medium text-on-primary transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
