"use client";

import React, { useState } from "react";
import { Menu, Moon, Sun, X, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "./ThemeProvider";
import type { EnquiryContext } from "./WhatsAppModal";

interface NavbarProps {
  onOpenEnquiry: (ctx: EnquiryContext) => void;
}

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const { mode, toggleMode, mounted } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const openGeneralEnquiry = () => {
    setMenuOpen(false);
    onOpenEnquiry({
      title: `${siteConfig.brand.name} — Private Consultation`,
      prefillMessage: siteConfig.contact.defaultWhatsappMessage,
    });
  };

  return (
    <header className="sticky top-0 z-40 bg-obsidian/90 backdrop-blur-md border-b border-hairline">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 group shrink-0"
          aria-label={siteConfig.brand.name}
        >
          <span className="w-8 h-8 border border-brass flex items-center justify-center font-display text-lg text-brass">
            {siteConfig.brand.logoMonogram}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg sm:text-xl tracking-[0.14em] uppercase leading-none text-ivory">
              {siteConfig.brand.shortName}
            </span>
            <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-ash mt-1 hidden sm:block">
              {siteConfig.brand.city} · {siteConfig.brand.established}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {siteConfig.navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-mono uppercase tracking-[0.16em] text-ash hover:text-brass transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={
              mounted && mode === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="p-2.5 border border-hairline text-ash hover:text-ivory hover:border-brass transition-colors"
            title={mounted && mode === "dark" ? "Light mode" : "Dark mode"}
          >
            {mounted && mode === "light" ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={openGeneralEnquiry}
            className="hidden sm:inline-flex items-center gap-2 bg-brass text-[#0D0B0C] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em] hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{siteConfig.navigation.ctaLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-2.5 border border-hairline text-ivory hover:border-brass transition-colors"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-hairline bg-onyx px-4 sm:px-8 py-6 space-y-5">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-3"
          >
            {siteConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 border-b border-hairline/60 font-mono text-xs uppercase tracking-[0.18em] text-ivory hover:text-brass transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={openGeneralEnquiry}
            className="w-full inline-flex items-center justify-center gap-2 bg-brass text-[#0D0B0C] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.15em]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{siteConfig.navigation.ctaLabel}</span>
          </button>
        </div>
      )}
    </header>
  );
}
