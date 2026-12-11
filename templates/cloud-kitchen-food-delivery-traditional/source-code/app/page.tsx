import { OffersBanner } from "@/components/OffersBanner";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CulinaryMarquee } from "@/components/CulinaryMarquee";
import { ChefSpecials } from "@/components/ChefSpecials";
import { DishGrid } from "@/components/DishGrid";
import { PartnerPlatforms } from "@/components/PartnerPlatforms";
import { HeritageStory } from "@/components/HeritageStory";
import { LocationSection } from "@/components/LocationSection";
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
        <CulinaryMarquee />
        <ChefSpecials />
        <DishGrid />
        <PartnerPlatforms />
        <HeritageStory />
        <LocationSection />
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppFloat />
    </div>
  );
}
