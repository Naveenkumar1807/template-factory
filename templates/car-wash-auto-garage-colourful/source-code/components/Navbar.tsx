"use client";

import React, { useEffect, useState } from "react";
import { CalendarCheck, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { theme, mounted, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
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
            <span className="font-display text-lg font-bold leading-tight tracking-tight text-ink">
              {siteConfig.brand.shortName}
            </span>
            <span className="text-xs font-medium text-muted">
              {siteConfig.brand.area}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-0.5 text-sm font-medium text-ink/80 transition-colors hover:text-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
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
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4 text-coral" />
            ) : (
              <Moon className="h-4 w-4 text-ink/80" />
            )}
          </button>

          <a
            href="#booking"
            className="hidden items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 sm:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" />
            Book a Slot
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-coral md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-card px-4 py-5 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-line/60 pb-3 text-base font-medium text-ink transition-colors hover:text-coral"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" />
              Book a Bay Slot
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
