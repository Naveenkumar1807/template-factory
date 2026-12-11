"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { siteConfig, type DishItem, type PromoCode } from "@/site.config";

export interface CartEntry {
  dish: DishItem;
  quantity: number;
}

interface CartContextValue {
  items: CartEntry[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (dish: DishItem) => void;
  removeItem: (dishId: string) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  clearCart: () => void;
  getQuantity: (dishId: string) => number;
  totalItems: number;
  subtotal: number;
  appliedPromo: PromoCode | null;
  promoError: string;
  applyPromoCode: (rawCode: string) => boolean;
  clearPromoCode: () => void;
  discountAmount: number;
  deliveryFee: number;
  packagingFee: number;
  grandTotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("virasat-rasoi-cart");
      if (saved) {
        const parsed = JSON.parse(saved) as { id: string; quantity: number }[];
        if (Array.isArray(parsed)) {
          const restored: CartEntry[] = [];
          for (const entry of parsed) {
            const dish = siteConfig.dishes.find((d) => d.id === entry.id);
            if (dish && entry.quantity > 0) {
              restored.push({ dish, quantity: entry.quantity });
            }
          }
          setItems(restored);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      const compact = items.map((i) => ({ id: i.dish.id, quantity: i.quantity }));
      localStorage.setItem("virasat-rasoi-cart", JSON.stringify(compact));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const addItem = (dish: DishItem) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.dish.id === dish.id);
      if (existing) {
        return prev.map((entry) =>
          entry.dish.id === dish.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { dish, quantity: 1 }];
    });
  };

  const removeItem = (dishId: string) => {
    setItems((prev) => prev.filter((entry) => entry.dish.id !== dishId));
  };

  const updateQuantity = (dishId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(dishId);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.dish.id === dishId ? { ...entry, quantity } : entry
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedPromo(null);
    setPromoError("");
  };

  const getQuantity = (dishId: string) => {
    return items.find((entry) => entry.dish.id === dishId)?.quantity ?? 0;
  };

  const totalItems = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + entry.dish.price * entry.quantity, 0),
    [items]
  );

  const applyPromoCode = (rawCode: string): boolean => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      setPromoError("Enter a promo code to apply.");
      return false;
    }
    const found = siteConfig.promoCodes.find((p) => p.code === normalized);
    if (!found) {
      setPromoError(`Code "${normalized}" is not active today.`);
      setAppliedPromo(null);
      return false;
    }
    if (subtotal < found.minOrder) {
      setPromoError(
        `Add ₹${found.minOrder - subtotal} more to unlock ${found.code} (min. ₹${found.minOrder}).`
      );
      setAppliedPromo(null);
      return false;
    }
    setAppliedPromo(found);
    setPromoError("");
    return true;
  };

  const clearPromoCode = () => {
    setAppliedPromo(null);
    setPromoError("");
  };

  const discountAmount = useMemo(() => {
    if (!appliedPromo || subtotal < appliedPromo.minOrder) return 0;
    if (appliedPromo.discountAmount) return appliedPromo.discountAmount;
    if (appliedPromo.discountPercent) {
      const raw = Math.round((subtotal * appliedPromo.discountPercent) / 100);
      return appliedPromo.maxDiscount
        ? Math.min(raw, appliedPromo.maxDiscount)
        : raw;
    }
    return 0;
  }, [appliedPromo, subtotal]);

  const packagingFee = totalItems > 0 ? siteConfig.cart.packagingFee : 0;
  const deliveryFee =
    totalItems === 0 || subtotal >= siteConfig.cart.freeDeliveryAbove
      ? 0
      : siteConfig.cart.deliveryFee;

  const grandTotal = Math.max(0, subtotal - discountAmount + packagingFee + deliveryFee);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getQuantity,
        totalItems,
        subtotal,
        appliedPromo,
        promoError,
        applyPromoCode,
        clearPromoCode,
        discountAmount,
        deliveryFee,
        packagingFee,
        grandTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
