"use client";

import React, { useEffect, useState } from "react";
import { Menu, Moon, Sun, X, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";
import { buildWhatsAppUrl } from "@/lib/theme";

export function BrandMark() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.5" className="text-saffron" />
      <path
        d="M18 6 C21.5 11.5 21.5 17 18 22 C14.5 17 14.5 11.5 18 6 Z"
        fill="currentColor"
        className="text-saffron"
      />
      <path
        d="M8.5 14 C13.5 14.5 17 17.5 18 22 C13 21.5 9.5 18.5 8.5 14 Z"
        fill="currentColor"
        className="text-magenta"
      />
      <path
        d="M27.5 14 C22.5 14.5 19 17.5 18 22 C23 21.5 26.5 18.5 27.5 14 Z"
        fill="currentColor"
        className="text-peacock"
      />
      <circle cx="18" cy="26.5" r="2.5" fill="currentColor" className="text-turmeric" />
    </svg>
  );
}

export function Navbar() {
  const { mode, toggleMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur-md transition-colors">
      {/* 4-colour Indian textile scroll progress ribbon */}
      <div className="h-[3px] w-full bg-surface overflow-hidden" aria-hidden="true">
        <div
          className="h-full transition-[width] duration-150 ease-out flex"
          style={{ width: `${scrollProgress}%` }}
        >
          <span className="h-full w-1/4 bg-saffron" />
          <span className="h-full w-1/4 bg-magenta" />
          <span className="h-full w-1/4 bg-peacock" />
          <span className="h-full w-1/4 bg-turmeric" />
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-lg">
          <BrandMark />
          <div className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {siteConfig.brand.name}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:block">
              {siteConfig.brand.logoSubtext}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {siteConfig.navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={`Switch to ${mode === "light" ? siteConfig.theme.darkLabel : siteConfig.theme.lightLabel} theme`}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-saffron focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
          >
            {mode === "light" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-saffron" />
                <span className="hidden sm:inline">{siteConfig.theme.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-turmeric" />
                <span className="hidden sm:inline">{siteConfig.theme.darkLabel}</span>
              </>
            )}
          </button>

          <a
            href={siteConfig.navigation.ctaHref}
            className="hidden items-center gap-1.5 rounded-full bg-saffron px-4 py-2 text-xs font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 sm:inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
          >
            {siteConfig.navigation.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-ink lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-canvas px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {siteConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-ink hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              <a
                href={siteConfig.navigation.ctaHref}
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-saffron px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                {siteConfig.navigation.ctaLabel}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink"
              >
                <MessageCircle className="h-4 w-4 text-peacock" />
                {siteConfig.bookingSection.whatsappButtonLabel}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
