import { Footer } from "@/components/Footer";
import { GiftVoucherSection } from "@/components/GiftVoucherSection";
import { Hero } from "@/components/Hero";
import { LocationSection } from "@/components/LocationSection";
import { Navbar } from "@/components/Navbar";
import { PackageCards } from "@/components/PackageCards";
import { PhilosophySection } from "@/components/PhilosophySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TreatmentSlider } from "@/components/TreatmentSlider";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TreatmentSlider />
        <PackageCards />
        <PhilosophySection />
        <GiftVoucherSection />
        <TestimonialsSection />
        <LocationSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
