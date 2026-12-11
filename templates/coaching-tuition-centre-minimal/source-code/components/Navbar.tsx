"use client";

import { useState } from "react";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { mode, mounted, toggleMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-ink transition-transform duration-300 group-hover:scale-105"
          >
            <rect
              x="1"
              y="1"
              width="26"
              height="26"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M7 20C9.5 11 18.5 11 21 20"
              stroke="var(--accent)"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <line
              x1="5"
              y1="20"
              x2="23"
              y2="20"
              stroke="currentColor"
              strokeWidth="1.25"
            />
          </svg>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-semibold tracking-tight text-ink leading-none">
              {siteConfig.brand.name}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted leading-none">
              {siteConfig.brand.city} · {siteConfig.brand.established}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
            className="inline-flex h-9 w-9 items-center justify-center border border-rule bg-surface text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {mounted && mode === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={siteConfig.nav.ctaHref}
            className="hidden sm:inline-flex items-center gap-1.5 bg-accent px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>{siteConfig.nav.ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center border border-rule bg-surface text-ink lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-rule bg-canvas px-4 py-5 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {siteConfig.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-rule pb-2.5 text-base font-medium text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.nav.ctaHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-accent px-4 py-3 font-mono text-xs font-medium uppercase tracking-wider text-accent-ink"
            >
              <span>{siteConfig.nav.ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
