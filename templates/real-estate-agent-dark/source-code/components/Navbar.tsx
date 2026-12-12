"use client";

import React, { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "./ThemeProvider";

export function BrandEmblem() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="h-9 w-9 shrink-0"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="9"
        className="fill-elevated stroke-hairline transition-colors group-hover:stroke-copper"
        strokeWidth="1.5"
      />
      <path
        d="M11 29V11H21.5M11 20H19.5"
        className="stroke-ink"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      <path
        d="M21 11L26.5 29L30.5 16"
        className="stroke-copper"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar() {
  const { mode, toggleMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Custom Architectural Emblem & Wordmark */}
        <a
          href="#"
          className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
        >
          <BrandEmblem />
          <div className="min-w-0">
            <span className="block font-display text-lg font-bold tracking-tight text-ink">
              {siteConfig.brand.name}
            </span>
            <span className="block truncate text-xs text-muted">
              {siteConfig.brand.reraId}
            </span>
          </div>
        </a>

        {/* 5 Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink focus:outline-none focus-visible:text-copper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Theme Toggle + 1 CTA + Mobile Drawer Button */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={
              mode === "dark" ? "Switch to light coastal mode" : "Switch to dark basalt mode"
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-surface text-muted transition-colors hover:border-copper hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            {mode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#enquiry"
            className="hidden items-center gap-1.5 rounded-xl bg-copper px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper sm:inline-flex"
          >
            <span>{siteConfig.navCtaLabel}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-surface text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-surface px-4 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-base font-medium text-ink transition-colors hover:bg-elevated"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#enquiry"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-copper px-4 py-3 text-sm font-semibold text-white"
            >
              <span>{siteConfig.navCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
