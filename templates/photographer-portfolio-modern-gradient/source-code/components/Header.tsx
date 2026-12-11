"use client";

import { useState } from "react";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";

export function Header() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gallery-border bg-gallery-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Monogram & Wordmark */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
        >
          <span className="gradient-prism-border flex h-9 w-9 items-center justify-center rounded-sm bg-gallery-surface font-mono text-xs font-medium tracking-wider text-gallery-text">
            {siteConfig.brand.monogram}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-gallery-text sm:text-base">
              {siteConfig.brand.name}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.18em] text-gallery-muted sm:block">
              {siteConfig.brand.established} · INDIA
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-[0.16em] text-gallery-muted transition-colors hover:text-gallery-text focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-9 w-9 items-center justify-center border border-gallery-border bg-gallery-surface text-gallery-text transition-colors hover:border-gallery-indigo focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4 text-gallery-amber" />
            ) : (
              <Moon className="h-4 w-4 text-gallery-indigo" />
            )}
          </button>

          <a
            href="#booking"
            className="hidden items-center gap-1.5 bg-gallery-text px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-gallery-bg transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo sm:inline-flex"
          >
            <span>Commission</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center border border-gallery-border bg-gallery-surface text-gallery-text md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-gallery-border bg-gallery-surface px-4 py-5 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-gallery-border/70 py-2 font-mono text-xs uppercase tracking-[0.18em] text-gallery-text"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-gallery-indigo px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-white"
            >
              <span>Book a Commission</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
