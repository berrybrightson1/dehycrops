import { HeroSlider } from "@/components/sections/hero-slider";
import { TrustBadges } from "@/components/sections/trust-badges";
import { PartnersMarquee } from "@/components/sections/partners-marquee";
import { HomeIntro } from "@/components/sections/home-intro";
import { ProcessPreview } from "@/components/sections/process-preview";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { Testimonials } from "@/components/sections/testimonials";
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
      <FeaturedProducts />
      <ProcessPreview />
      <Testimonials />
      <CaseStudiesSection />
      <ImpactBanner />
      <ContactStrip />
    </>
  );
}
