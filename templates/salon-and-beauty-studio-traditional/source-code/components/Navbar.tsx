"use client";

import React, { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";

export function BrandEmblem() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="w-8 h-8 text-accent shrink-0"
    >
      <path
        d="M18 3C11.5 3 7 8.5 7 15.5V31h22V15.5C29 8.5 24.5 3 18 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M18 9c-2.6 3.1-3.5 6.2-3.5 9.2 0 2.5 1.5 4.3 3.5 4.3s3.5-1.8 3.5-4.3C21.5 15.2 20.6 12.1 18 9Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="18" cy="26" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function Navbar() {
  const { mode, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-canvas/85 backdrop-blur-md border-b border-border/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full pr-2"
        >
          <BrandEmblem />
          <span className="font-display text-2xl font-semibold tracking-tight text-ink">
            {siteConfig.brand.name}
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted hover:text-ink transition-colors relative py-1 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-accent after:transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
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
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface text-sm font-medium text-ink hover:bg-border/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mode === "dark" ? (
              <>
                <Sun className="w-4 h-4 text-secondary" aria-hidden="true" />
                <span className="hidden sm:inline">{siteConfig.theme.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-accent" aria-hidden="true" />
                <span className="hidden sm:inline">{siteConfig.theme.darkLabel}</span>
              </>
            )}
          </button>

          <a
            href="#booking"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-accent text-accentInk text-sm font-semibold hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Book Ritual
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface text-ink hover:bg-border/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-border/60 bg-canvas/95 backdrop-blur-md px-5 py-6 space-y-5"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-lg font-display font-medium text-ink hover:text-accent transition-colors border-b border-border/40 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-1">
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded-full bg-accent text-accentInk text-sm font-semibold"
            >
              Book Ritual
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
