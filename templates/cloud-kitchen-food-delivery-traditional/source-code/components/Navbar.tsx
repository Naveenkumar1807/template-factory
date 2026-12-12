"use client";

import { useState } from "react";
import { Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "./ThemeProvider";
import { useCart } from "./CartContext";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { totalItems, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-hairline/80 bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Masthead Brand */}
        <a
          href="#"
          className="flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface font-display text-base font-bold tracking-tight text-crimson">
            {siteConfig.brand.monogram}
          </span>
          <div className="min-w-0">
            <span className="block font-display text-xl font-bold leading-none tracking-tight text-ink">
              {siteConfig.brand.name}
            </span>
            <span className="mt-1 block truncate text-xs font-medium text-muted">
              {siteConfig.brand.established}
            </span>
          </div>
        </a>

        {/* Desktop Links (5 links) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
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

        {/* Actions: Cart Badge, Theme Toggle, 1 CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            className="relative inline-flex h-10 items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 text-sm font-medium text-ink transition hover:border-crimson/50 hover:text-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            aria-label={`Open order basket with ${totalItems} items`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
            <span className="hidden sm:inline">Basket</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-bold tabular-nums ${
                totalItems > 0
                  ? "bg-crimson text-white"
                  : "bg-card text-muted"
              }`}
            >
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition hover:border-crimson/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            aria-label={
              theme === "dark"
                ? "Switch to sunlit light mode"
                : "Switch to ember dark mode"
            }
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-brass" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-ink" aria-hidden="true" />
            )}
          </button>

          <a
            href={siteConfig.navCta.href}
            className="hidden items-center justify-center rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson sm:inline-flex"
          >
            {siteConfig.navCta.label}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-ink lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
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
          className="border-t border-hairline bg-surface px-4 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-3.5">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-hairline/60 pb-2.5 text-base font-medium text-ink transition hover:text-crimson"
              >
                {item.label}
              </a>
            ))}
            <a
              href={siteConfig.navCta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-full bg-crimson px-5 py-3 text-sm font-semibold text-white"
            >
              {siteConfig.navCta.label}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
