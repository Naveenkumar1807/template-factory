"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [isDark, setIsDark] = useState(
    siteConfig.theme.defaultMode === "dark",
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("kora-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cinnamon"
        >
          <span className="gradient-bg-warm flex h-10 w-10 items-center justify-center rounded-2xl font-display text-base font-semibold tracking-tight text-white shadow-sm transition-transform group-hover:scale-105">
            {siteConfig.brand.shortMark}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold leading-none tracking-tight text-ink">
              {siteConfig.brand.name}
            </span>
            <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {siteConfig.brand.neighbourhood}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.navigation.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink focus:outline-none focus-visible:text-ink focus-visible:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark
                ? `Switch to ${siteConfig.theme.lightLabel} mode`
                : `Switch to ${siteConfig.theme.darkLabel} mode`
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-jaggery/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cinnamon"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-jaggery" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {siteConfig.theme.lightLabel}
                </span>
              </>
            ) : (
              <>
                <Moon
                  className="h-3.5 w-3.5 text-roseberry"
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">
                  {siteConfig.theme.darkLabel}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open WhatsApp order bag with ${bagCount} items`}
            className="gradient-bg-warm inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cinnamon sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Bag</span>
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[11px] leading-none">
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-ink lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-surface/95 px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            {siteConfig.navigation.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-card"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
