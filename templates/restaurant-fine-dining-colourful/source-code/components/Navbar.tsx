"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-terracotta focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
        >
          {/* Original Geometric Chettinad Tile Emblem */}
          <svg
            width="34"
            height="34"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover:rotate-45"
          >
            <rect width="36" height="36" fill="var(--accent-terracotta)" />
            <path d="M18 4L32 18L18 32L4 18L18 4Z" fill="var(--accent-saffron)" />
            <circle cx="18" cy="18" r="5" fill="var(--accent-kokum)" />
          </svg>
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold leading-none tracking-tight text-ink">
              {siteConfig.brand.name}
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {siteConfig.brand.city}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href="#reserve"
            className="hidden h-10 items-center bg-terracotta px-4 text-sm font-semibold text-white transition-colors hover:bg-kokum focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta sm:inline-flex"
          >
            Reserve Table
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline bg-card text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-hairline bg-surface px-4 py-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col divide-y divide-hairline">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-ink transition-colors hover:text-terracotta"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex h-11 items-center justify-center bg-terracotta px-4 text-sm font-semibold text-white"
            >
              Reserve Table
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
