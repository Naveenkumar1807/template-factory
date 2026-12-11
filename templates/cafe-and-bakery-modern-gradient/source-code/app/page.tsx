"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroBento } from "@/components/HeroBento";
import { FreshBakesMarquee } from "@/components/FreshBakesMarquee";
import { FreshBakesRack } from "@/components/FreshBakesRack";
import { MenuSection } from "@/components/MenuSection";
import { OrderBuilder } from "@/components/OrderBuilder";
import { InstagramFeed } from "@/components/InstagramFeed";
import { VisitSection } from "@/components/VisitSection";
import { WhatsAppFloatDrawer } from "@/components/WhatsAppFloatDrawer";
import { Footer } from "@/components/Footer";
import { CartItem } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";

export default function HomePage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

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
  };

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const jumpToOrder = () => {
    const el = document.getElementById("order");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar bagCount={bagCount} onOpenBag={() => setDrawerOpen(true)} />
      <main className="flex-1">
        <HeroBento onJumpToOrder={jumpToOrder} />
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
        <InstagramFeed />
        <VisitSection />
      </main>
      <Footer />
      <WhatsAppFloatDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onOpen={() => setDrawerOpen(true)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
      />
    </div>
  );
}
