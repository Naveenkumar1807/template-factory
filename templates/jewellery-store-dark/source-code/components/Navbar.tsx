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
    <header className="sticky top-0 z-40 border-b border-hairline/80 bg-obsidian/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3"
          aria-label={siteConfig.brand.name}
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/50 bg-onyx text-brass transition-transform duration-300 group-hover:scale-105"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <polygon points="12 2 20 9 12 22 4 9" />
              <polyline points="4 9 12 12 20 9" />
              <line x1="12" y1="2" x2="12" y2="22" />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="font-display text-xl font-semibold tracking-wide text-ivory sm:text-2xl">
              {siteConfig.brand.shortName}
            </span>
            <span className="hidden text-xs text-ash sm:block">
              {siteConfig.brand.city} · {siteConfig.brand.established}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-ash transition-colors hover:text-brass"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={
              mounted && mode === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ash transition-colors hover:border-brass hover:text-ivory"
            title={mounted && mode === "dark" ? "Light mode" : "Dark mode"}
          >
            {mounted && mode === "light" ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={openGeneralEnquiry}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-brassInk transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{siteConfig.navigation.ctaLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ivory transition-colors hover:border-brass lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="space-y-5 border-t border-hairline bg-onyx px-4 py-6 sm:px-6 lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            {siteConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-hairline/60 py-3 text-base font-medium text-ivory transition-colors hover:text-brass"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={openGeneralEnquiry}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-semibold text-brassInk"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{siteConfig.navigation.ctaLabel}</span>
          </button>
        </div>
      )}
    </header>
  );
}
