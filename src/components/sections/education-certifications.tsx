import { Section } from "@/components/ui/section";
import { EducationList } from "./education";
import { CertificationList } from "./certifications";

export function EducationCertifications() {
  return (
    <Section id="education" index="06" eyebrow="Education & Certifications" title="Academic foundation">
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <EducationList />
        <div id="certifications" className="scroll-mt-24">
          <CertificationList />
        </div>
      </div>
    </Section>
  );
}
