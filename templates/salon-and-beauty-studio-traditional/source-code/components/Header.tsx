"use client";

import React, { useState } from "react";
import { Menu, Moon, Sun, X, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Header() {
  const { mode, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-border">
      {/* Top editorial masthead strip */}
      <div className="border-b border-border/70 bg-surface/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-8 flex items-center justify-between text-[11px] font-mono tracking-[0.16em] uppercase text-muted">
          <span>{siteConfig.brand.editionLabel}</span>
          <span className="hidden sm:inline">
            {siteConfig.brand.established} · {siteConfig.contact.phoneDisplay}
          </span>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-baseline gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-ink">
            {siteConfig.brand.name}
          </span>
          <span className="hidden md:inline font-display italic text-xs text-muted group-hover:text-accent transition-colors">
            Atelier
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted hover:text-ink transition-colors relative py-1 after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-accent after:transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${
              mode === "dark" ? siteConfig.theme.lightLabel : siteConfig.theme.darkLabel
            } mode`}
            title={
              mode === "dark"
                ? `Switch to ${siteConfig.theme.lightLabel}`
                : `Switch to ${siteConfig.theme.darkLabel}`
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border bg-surface/70 hover:border-ink text-xs font-mono tracking-wider uppercase text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mode === "dark" ? (
              <>
                <Sun className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                <span className="hidden sm:inline">{siteConfig.theme.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-plum" aria-hidden="true" />
                <span className="hidden sm:inline">{siteConfig.theme.darkLabel}</span>
              </>
            )}
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-accent text-accentInk text-xs font-mono uppercase tracking-[0.14em] hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp Book</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-border text-ink hover:border-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-border bg-canvas px-4 py-5 space-y-3"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 border-b border-border/60 text-base font-display text-ink hover:text-accent transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-2">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-accent text-accentInk text-xs font-mono uppercase tracking-[0.14em]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
