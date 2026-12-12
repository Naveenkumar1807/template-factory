"use client";

import React, { useState } from "react";
import { Compass, Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-accent-soft font-display text-base font-semibold text-ink transition-transform group-hover:rotate-6">
            <Compass className="h-5 w-5 text-accent" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-lg font-semibold tracking-tight text-ink">
              {siteConfig.brand.name}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-muted sm:block">
              {siteConfig.brand.established}
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
              theme === "light"
                ? "Switch to Twilight Train dark mode"
                : "Switch to Morning Postcard light mode"
            }
            className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {theme === "light" ? (
              <>
                <Moon className="h-4 w-4 text-muted" aria-hidden="true" />
                <span className="hidden sm:inline">Twilight</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4 text-pastel-butter-ink" aria-hidden="true" />
                <span className="hidden sm:inline">Postcard</span>
              </>
            )}
          </button>

          <a
            href="#enquire"
            className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:inline-flex"
          >
            <span>Plan a Trip</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-ink lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border bg-bg px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-medium text-ink hover:bg-surface"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#enquire"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-4 py-3 text-sm font-medium text-accent-ink"
            >
              <span>Plan a Custom Trip</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
