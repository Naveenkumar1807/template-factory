import { OffersBanner } from "@/components/OffersBanner";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { CulinaryMarquee } from "@/components/CulinaryMarquee";
import { ChefSpecials } from "@/components/ChefSpecials";
import { DishGrid } from "@/components/DishGrid";
import { ProcessSection } from "@/components/ProcessSection";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LocationAndEnquiry } from "@/components/LocationAndEnquiry";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <OffersBanner />
      <Navbar />
      <main>
        <HeroSection />
        <TrustStrip />
        <CulinaryMarquee />
        <ChefSpecials />
        <DishGrid />
        <ProcessSection />
        <GalleryLightbox />
        <TestimonialsSlider />
        <PricingSection />
        <FaqAccordion />
        <LocationAndEnquiry />
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppFloat />
    </div>
  );
}
