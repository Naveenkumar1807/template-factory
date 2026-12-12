"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";

function StudioApertureEmblem() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="h-9 w-9 shrink-0 text-gallery-indigo transition-transform duration-300 group-hover:scale-105"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="10"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1.25"
      />
      <circle
        cx="18"
        cy="18"
        r="7.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M18 10.5L22.2 18L18 25.5M18 10.5L13.8 18L18 25.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="2.1" fill="currentColor" />
    </svg>
  );
}

export function Header() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-gallery-border/80 bg-gallery-bg/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
        <a
          href="#"
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
        >
          <StudioApertureEmblem />
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-gallery-text sm:text-xl">
              {siteConfig.brand.shortName}
            </span>
            <span className="hidden text-xs font-medium text-gallery-muted sm:block">
              {siteConfig.brand.locationLabel}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {siteConfig.navigation.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-1 py-0.5 text-sm font-medium text-gallery-muted transition-colors hover:text-gallery-text focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gallery-border bg-gallery-surface text-gallery-text transition hover:border-gallery-indigo focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4 text-gallery-indigo" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-gallery-indigo" aria-hidden="true" />
            )}
          </button>

          <a
            href={siteConfig.navigation.ctaHref}
            className="indigo-btn hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] shadow-md transition hover:scale-[1.02] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo sm:inline-flex"
          >
            <span>{siteConfig.navigation.ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gallery-border bg-gallery-surface text-gallery-text transition hover:border-gallery-indigo focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo lg:hidden"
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
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-gallery-border bg-gallery-surface px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {siteConfig.navigation.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-medium text-gallery-text transition hover:bg-gallery-elevated"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href={siteConfig.navigation.ctaHref}
            onClick={() => setMobileOpen(false)}
            className="indigo-btn mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em]"
          >
            <span>{siteConfig.navigation.ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
