import { HeroSlider } from "@/components/sections/hero-slider";
import { TrustBadges } from "@/components/sections/trust-badges";
import { PartnersMarquee } from "@/components/sections/partners-marquee";
import { HomeIntro } from "@/components/sections/home-intro";
import { SdgSection } from "@/components/sections/sdg-section";
import { ProcessPreview } from "@/components/sections/process-preview";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { Testimonials } from "@/components/sections/testimonials";
import { FarmVisitVideo } from "@/components/sections/farm-visit-video";
import { CaseStudiesSection } from "@/components/sections/case-studies-section";
import { ImpactBanner } from "@/components/sections/impact-banner";
import { ContactStrip } from "@/components/sections/contact-strip";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <TrustBadges />
      <PartnersMarquee />
      <HomeIntro />
      <SdgSection />
      <FeaturedProducts />
      <ProcessPreview />
      <Testimonials />
      <FarmVisitVideo />
      <CaseStudiesSection />
      <ImpactBanner />
      <ContactStrip />
    </>
  );
}
