import Navbar from "@/components/Navbar";
import HeroVideoStage from "@/components/HeroVideoStage";
import ChefsSpecials from "@/components/ChefsSpecials";
import MenuSection from "@/components/MenuSection";
import StoryBento from "@/components/StoryBento";
import ReservationSection from "@/components/ReservationSection";
import LocationSection from "@/components/LocationSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroVideoStage />
        <ChefsSpecials />
        <MenuSection />
        <StoryBento />
        <ReservationSection />
        <LocationSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
