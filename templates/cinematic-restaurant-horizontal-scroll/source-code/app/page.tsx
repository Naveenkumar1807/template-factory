import { ChefStory } from "@/components/ChefStory";
import { GalleryRow } from "@/components/GalleryRow";
import { Hero } from "@/components/Hero";
import { HorizontalStorySection } from "@/components/HorizontalStorySection";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { Navbar } from "@/components/Navbar";
import { ReservationFooter } from "@/components/ReservationFooter";
import { SignatureMenu } from "@/components/SignatureMenu";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <MarqueeStrip />
        <HorizontalStorySection />
        <SignatureMenu />
        <ChefStory />
        <GalleryRow />
      </main>
      <ReservationFooter />
    </>
  );
}
