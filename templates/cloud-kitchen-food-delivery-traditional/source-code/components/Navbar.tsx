"use client";

import { useState } from "react";
import { Menu, Moon, ShoppingBag, Sun, X, ExternalLink } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "./ThemeProvider";
import { useCart } from "./CartContext";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { totalItems, subtotal, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Masthead Brand */}
        <a
          href="#"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink bg-surface font-display text-base font-bold tracking-tight text-crimson">
            {siteConfig.brand.monogram}
          </span>
          <div className="min-w-0">
            <span className="block font-display text-lg font-bold leading-none tracking-tight text-ink sm:text-xl">
              {siteConfig.brand.name}
            </span>
            <span className="mt-1 block truncate font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {siteConfig.brand.established}
            </span>
          </div>
        </a>

        {/* Desktop Editorial Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-crimson focus:outline-none focus-visible:text-crimson"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Partner Links, Theme Toggle, Cart Trigger */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-1.5 xl:flex">
            <a
              href={siteConfig.partners.swiggy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition hover:border-brass hover:text-brass"
            >
              Swiggy <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.partners.zomato.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition hover:border-crimson hover:text-crimson"
            >
              Zomato <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink transition hover:border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            aria-label={
              theme === "dark" ? "Switch to sunlit light mode" : "Switch to ember dark mode"
            }
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-brass" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-ink" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-2 border border-ink bg-ink px-3 py-2 text-xs font-semibold text-canvas transition hover:bg-crimson hover:border-crimson hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson sm:px-4 sm:text-sm"
            aria-label={`Open order basket with ${totalItems} items`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Basket</span>
            <span className="font-mono text-xs">
              ({totalItems})
              {totalItems > 0 ? ` · ${siteConfig.cart.currencySymbol}${subtotal}` : ""}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-surface px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-hairline/70 pb-2 text-sm font-medium text-ink hover:text-crimson"
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.partners.swiggy.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border border-hairline bg-card py-2 text-center font-mono text-xs font-bold uppercase tracking-wider text-ink"
              >
                Swiggy
              </a>
              <a
                href={siteConfig.partners.zomato.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border border-hairline bg-card py-2 text-center font-mono text-xs font-bold uppercase tracking-wider text-ink"
              >
                Zomato
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
