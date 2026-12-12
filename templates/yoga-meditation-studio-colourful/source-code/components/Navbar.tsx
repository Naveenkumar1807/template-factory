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
        d="M18 6.5 C21.5 11.8 21.5 17 18 22 C14.5 17 14.5 11.8 18 6.5 Z"
        fill="currentColor"
        className="text-saffron"
      />
      <path
        d="M8.8 14.2 C13.5 14.8 16.8 17.6 18 22 C13.2 21.4 9.8 18.6 8.8 14.2 Z"
        fill="currentColor"
        className="text-saffron/70"
      />
      <path
        d="M27.2 14.2 C22.5 14.8 19.2 17.6 18 22 C22.8 21.4 26.2 18.6 27.2 14.2 Z"
        fill="currentColor"
        className="text-saffron/70"
      />
      <circle cx="18" cy="26.5" r="2.2" fill="currentColor" className="text-ink" />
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
    <header className="sticky top-0 z-40 border-b border-border/80 bg-canvas/85 backdrop-blur-md transition-colors">
      <div className="h-[2px] w-full bg-surface overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-saffron transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
        >
          <BrandMark />
          <div className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {siteConfig.brand.name}
            </span>
            <span className="hidden text-xs text-muted sm:block">
              {siteConfig.brand.logoSubtext}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded px-1 py-0.5 text-sm font-medium text-muted transition-colors hover:text-saffron focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={`Switch to ${mode === "light" ? siteConfig.theme.darkLabel : siteConfig.theme.lightLabel} theme`}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-saffron focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
          >
            {mode === "light" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-saffron" />
                <span className="hidden sm:inline">{siteConfig.theme.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-saffron" />
                <span className="hidden sm:inline">{siteConfig.theme.darkLabel}</span>
              </>
            )}
          </button>

          <a
            href={siteConfig.navigation.ctaHref}
            className="hidden items-center gap-1.5 rounded-full bg-saffron px-5 py-2 text-xs font-semibold text-on-saffron shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:inline-flex"
          >
            {siteConfig.navigation.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-canvas px-4 py-5 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {siteConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-base font-medium text-ink transition-colors hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-border pt-4">
              <a
                href={siteConfig.navigation.ctaHref}
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-saffron px-4 py-3 text-center text-sm font-semibold text-on-saffron"
              >
                {siteConfig.navigation.ctaLabel}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-4 py-3 text-sm font-medium text-ink"
              >
                <MessageCircle className="h-4 w-4 text-saffron" />
                {siteConfig.bookingSection.whatsappButtonLabel}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
