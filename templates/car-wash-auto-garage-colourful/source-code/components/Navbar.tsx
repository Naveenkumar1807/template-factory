"use client";

import React, { useState } from "react";
import { Menu, Moon, Sun, X, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-coral to-cobalt text-white shadow-sm transition-transform group-hover:scale-105">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path d="M4 16L9 6H13.5L8.5 16H4Z" fill="currentColor" />
              <path
                d="M11.5 18L16.5 8H21L16 18H11.5Z"
                fill="currentColor"
                fillOpacity="0.65"
              />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-ink leading-tight">
              {siteConfig.brand.shortName}
            </span>
            <span className="text-[11px] font-medium text-muted">
              {siteConfig.brand.area}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-coral/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber" />
            ) : (
              <Moon className="h-4 w-4 text-ink/75" />
            )}
          </button>

          <a
            href="#booking"
            className="hidden items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md sm:inline-flex"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            Book a Slot
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-card px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-line/60 pb-2.5 text-base font-medium text-ink hover:text-coral"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" />
              Book a Bay Slot
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
