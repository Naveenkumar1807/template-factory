"use client";

import React, { useState } from "react";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Navbar() {
  const { mode, toggleMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 py-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
        >
          <span className="flex h-9 w-9 items-center justify-center bg-vermilion font-display text-sm font-extrabold tracking-tight text-white">
            {siteConfig.brand.shortMark}
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-extrabold uppercase tracking-tight text-ink">
              {siteConfig.brand.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">
              {siteConfig.brand.city}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 py-2.5">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="flex h-9 w-9 items-center justify-center border border-border bg-card text-ink transition-colors hover:border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
          >
            {mode === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 bg-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-canvas transition-colors hover:bg-vermilion hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion sm:inline-flex"
          >
            <span>{siteConfig.nav.primaryCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 items-center justify-center border border-border bg-card text-ink lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-canvas px-4 py-4 lg:hidden">
          <div className="mb-3 border-b border-border pb-2 font-mono text-[11px] uppercase tracking-wider text-vermilion">
            {siteConfig.brand.openStatusText}
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border/60 py-2.5 font-display text-base font-bold uppercase tracking-tight text-ink hover:text-vermilion"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 bg-vermilion px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white"
          >
            <span>{siteConfig.nav.primaryCta}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
