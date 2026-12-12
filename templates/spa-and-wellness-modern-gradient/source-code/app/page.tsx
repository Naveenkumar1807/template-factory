import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { HeroSection } from "@/components/HeroSection";
import { LocationAndEnquiry } from "@/components/LocationAndEnquiry";
import { Navbar } from "@/components/Navbar";
import { PricingAndVouchers } from "@/components/PricingAndVouchers";
import { ProcessSection } from "@/components/ProcessSection";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { TreatmentSlider } from "@/components/TreatmentSlider";
import { TrustStrip } from "@/components/TrustStrip";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <TreatmentSlider />
        <ProcessSection />
        <GalleryLightbox />
        <TestimonialsSlider />
        <PricingAndVouchers />
        <FaqAccordion />
        <LocationAndEnquiry />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
