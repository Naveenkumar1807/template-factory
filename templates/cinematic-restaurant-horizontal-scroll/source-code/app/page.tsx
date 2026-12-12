import { ChefStory } from "@/components/ChefStory";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { HorizontalStorySection } from "@/components/HorizontalStorySection";
import { Navbar } from "@/components/Navbar";
import { PackagesSection } from "@/components/PackagesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ReservationSection } from "@/components/ReservationSection";
import { SignatureMenu } from "@/components/SignatureMenu";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TrustStrip } from "@/components/TrustStrip";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <HorizontalStorySection />
        <SignatureMenu />
        <ProcessSection />
        <ChefStory />
        <GallerySection />
        <TestimonialsSection />
        <PackagesSection />
        <FaqSection />
        <ReservationSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
