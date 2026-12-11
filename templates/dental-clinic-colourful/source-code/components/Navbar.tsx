"use client";

import React, { useState } from "react";
import { Menu, Moon, Sun, X, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { mode, toggleMode } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label={siteConfig.brand.name}
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5">
            <svg
              viewBox="0 0 36 36"
              className="h-6 w-6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M11 8.5C8.2 8.5 6.5 10.9 6.5 14C6.5 17.6 8.3 21.8 9.8 25.8C10.5 27.6 12.1 28.5 13.5 28.5C14.7 28.5 15.5 27.3 16.1 25.2C16.6 23.4 17.2 22.5 18 22.5C18.8 22.5 19.4 23.4 19.9 25.2C20.5 27.3 21.3 28.5 22.5 28.5C23.9 28.5 25.5 27.6 26.2 25.8C27.7 21.8 29.5 17.6 29.5 14C29.5 10.9 27.8 8.5 25 8.5C22.9 8.5 21.2 9.6 18 9.6C14.8 9.6 13.1 8.5 11 8.5Z"
                stroke="var(--color-teal)"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <circle cx="26.5" cy="8.5" r="3" fill="var(--color-coral)" />
              <path
                d="M13.5 15.5C14.8 17.1 16.4 17.8 18 17.8C19.6 17.8 21.2 17.1 22.5 15.5"
                stroke="var(--color-amber)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg tracking-tight text-ink sm:text-xl">
              {siteConfig.brand.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {siteConfig.brand.city}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={
              mode === "light"
                ? `Switch to ${siteConfig.theme.darkLabel} dark mode`
                : `Switch to ${siteConfig.theme.lightLabel} light mode`
            }
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-teal/50"
          >
            {mode === "light" ? (
              <>
                <Moon className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                <span className="hidden sm:inline">{siteConfig.theme.darkLabel}</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                <span className="hidden sm:inline">{siteConfig.theme.lightLabel}</span>
              </>
            )}
          </button>

          <a
            href={siteConfig.nav.ctaHref}
            className="hidden items-center gap-2 rounded-lg bg-teal px-4 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            {siteConfig.nav.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-ink lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-card px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {siteConfig.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-ink hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.nav.ctaHref}
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-teal px-4 py-2.5 text-sm font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {siteConfig.nav.ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
