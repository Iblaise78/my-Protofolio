import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { BusinessDevelopment } from "@/components/sections/business";
import { ProjectsSection } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { EducationCertifications } from "@/components/sections/education-certifications";
import { Services } from "@/components/sections/services";
import { GithubSection } from "@/components/sections/github";
import { AchievementsInterests } from "@/components/sections/achievements-interests";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";

export const revalidate = 21600; // refresh GitHub data every 6 hours

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <BusinessDevelopment />
      <ProjectsSection />
      <Experience />
      <EducationCertifications />
      <Services />
      <GithubSection />
      <AchievementsInterests />
      <Testimonials />
      <Contact />
    </>
  );
}
