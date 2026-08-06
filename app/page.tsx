import { HomeHero } from "@/components/home-hero";
import {
  CapabilitiesSection,
  ComplianceSection,
  CooperationSection,
  FinalCtaSection,
  JointBrandSection,
  OperatingLoopSection
} from "@/components/home-sections";

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <CooperationSection />
      <OperatingLoopSection />
      <JointBrandSection />
      <CapabilitiesSection />
      <ComplianceSection />
      <FinalCtaSection />
    </main>
  );
}
