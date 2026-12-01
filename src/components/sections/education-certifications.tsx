import { Section } from "@/components/ui/section";
import { EducationList } from "./education";
import { CertificationList } from "./certifications";

export function EducationCertifications() {
  return (
    <Section id="education" title="Education and certifications">
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <EducationList />
        <div id="certifications" className="scroll-mt-24">
          <CertificationList />
        </div>
      </div>
    </Section>
  );
}
