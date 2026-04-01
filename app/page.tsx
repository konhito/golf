import { BeamsBackgroundDemo } from "@/components/ui/demo";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ImpactSection } from "@/components/landing/impact-section";
import { PrizeExplanation } from "@/components/landing/prize-explanation";
import { Testimonials } from "@/components/landing/testimonials";
import { BentoHighlights } from "@/components/landing/bento-highlights";
import { PlatformBlueprint } from "@/components/landing/platform-blueprint";
import { SiteFooter } from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="flex-1 bg-[#0b0f19] text-white">
      <BeamsBackgroundDemo />
      <BentoHighlights />
      <HowItWorks />
      <ImpactSection />
      <PrizeExplanation />
      <Testimonials />
      <PlatformBlueprint />
      <SiteFooter />
    </div>
  );
}
