import { CheckoutPreviewSection } from "@/components/home/checkout-preview-section";
import { FeaturedProductsSection } from "@/components/home/featured-products-section";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { TrustBadgesSection } from "@/components/home/trust-badges-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadgesSection />
      <FeaturedProductsSection />
      <HowItWorksSection />
      <CheckoutPreviewSection />
    </>
  );
}
