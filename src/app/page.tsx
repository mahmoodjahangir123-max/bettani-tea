import { HeroHome } from "@/components/sections/hero-home";
import { HeritageSection } from "@/components/sections/heritage-section";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { CTASection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroHome />
      <HeritageSection />
      <FeaturedProducts />
      <CTASection />
    </>
  );
}
