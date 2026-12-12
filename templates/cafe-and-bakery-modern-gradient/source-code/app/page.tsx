"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { FreshBakesMarquee } from "@/components/FreshBakesMarquee";
import { FreshBakesRack } from "@/components/FreshBakesRack";
import { MenuSection } from "@/components/MenuSection";
import { OrderBuilder } from "@/components/OrderBuilder";
import { ProcessSection } from "@/components/ProcessSection";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { VisitAndEnquiry } from "@/components/VisitAndEnquiry";
import { WhatsAppFloatDrawer } from "@/components/WhatsAppFloatDrawer";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Toast, ToastMessage } from "@/components/Toast";
import { CartItem } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";

export default function HomePage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (title: string, description?: string) => {
    setToast({ id: Date.now(), title, description });
  };

  const handleAdd = (item: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const handleAddSuggestedCombo = () => {
    const loaf = siteConfig.freshBakesSection.items[0];
    const pastry = siteConfig.freshBakesSection.items[1];
    const coffee = siteConfig.menuSection.items.find(
      (i) => i.id === "menu-ratnagiri-pourover",
    );

    const defaults: CartItem[] = [
      {
        id: loaf.id,
        name: loaf.name,
        priceInr: loaf.priceInr,
        unitLabel: loaf.weight,
        quantity: 1,
      },
      {
        id: pastry.id,
        name: pastry.name,
        priceInr: pastry.priceInr,
        unitLabel: pastry.weight,
        quantity: 2,
      },
      ...(coffee
        ? [
            {
              id: coffee.id,
              name: coffee.name,
              priceInr: coffee.priceInr,
              unitLabel: coffee.weightOrSize,
              quantity: 1,
            },
          ]
        : []),
    ];
    setCart(defaults);
    showToast("Morning combo added to your bag");
  };

  const handleSelectPackage = (pkgItem: Omit<CartItem, "quantity">) => {
    handleAdd(pkgItem);
    showToast(
      `${pkgItem.name} added to your order`,
      "Review your pickup window and dispatch on WhatsApp below.",
    );
    const el = document.getElementById("order");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const jumpToOrder = () => {
    const el = document.getElementById("order");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SmoothScroll />
      <Navbar bagCount={bagCount} onOpenBag={() => setDrawerOpen(true)} />
      <main className="flex-1">
        <HeroSection onJumpToOrder={jumpToOrder} />
        <TrustStrip />
        <FreshBakesMarquee />
        <FreshBakesRack
          cart={cart}
          onAdd={handleAdd}
          onUpdateQty={handleUpdateQty}
        />
        <MenuSection
          cart={cart}
          onAdd={handleAdd}
          onUpdateQty={handleUpdateQty}
        />
        <OrderBuilder
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onClearCart={() => setCart([])}
          onAddSuggested={handleAddSuggestedCombo}
        />
        <ProcessSection />
        <GalleryLightbox />
        <TestimonialsSlider />
        <PricingSection onSelectPackage={handleSelectPackage} />
        <FaqAccordion />
        <VisitAndEnquiry onShowToast={showToast} />
      </main>
      <Footer />
      <WhatsAppFloatDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onOpen={() => setDrawerOpen(true)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
      />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
