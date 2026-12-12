"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ThemeToggle } from "./ThemeToggle";

function SanctuaryEmblem() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="h-8 w-8 shrink-0 text-[var(--color-primary)] transition-transform duration-300 group-hover:scale-105"
    >
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="14.5"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />
      <path
        d="M9 22.5V15.5C9 11.634 12.134 8.5 16 8.5C19.866 8.5 23 11.634 23 15.5V22.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M16 12.5C14.3 14.4 13.5 16.1 13.5 17.6C13.5 19 14.6 20.1 16 20.1C17.4 20.1 18.5 19 18.5 17.6C18.5 16.1 17.7 14.4 16 12.5Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <path
        d="M10.5 22.5H21.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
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
    <header className="glass-nav sticky top-0 z-40 border-b hairline">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
        <a
          href="#"
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <SanctuaryEmblem />
          <span className="flex flex-col">
            <span className="font-serif text-2xl leading-none tracking-tight text-[var(--color-text)] sm:text-[1.75rem]">
              {siteConfig.brand.shortName}
            </span>
            <span className="mt-0.5 hidden text-xs tracking-[0.06em] text-[var(--color-muted)] sm:block">
              {siteConfig.brand.locationTag}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {siteConfig.navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-1 py-0.5 text-sm font-medium text-[var(--color-muted)] transition hover:text-[var(--color-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href={siteConfig.navigation.ctaHref}
            className="btn-terracotta hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] shadow-md transition hover:scale-[1.02] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] sm:inline-flex"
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
            className="glass-card inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-text)] transition hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] lg:hidden"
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
          className="border-t hairline bg-[var(--color-surface)] px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {siteConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-alt)]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={siteConfig.navigation.ctaHref}
            onClick={() => setMobileOpen(false)}
            className="btn-terracotta mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]"
          >
            <span>{siteConfig.navigation.ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
