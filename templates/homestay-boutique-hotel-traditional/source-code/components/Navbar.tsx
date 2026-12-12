"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";

function HaveliEmblem() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="h-9 w-9 text-indigo transition-colors group-hover:text-ink"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="10"
        className="fill-surface stroke-hairline"
        strokeWidth="1.25"
      />
      <path
        d="M9.5 27V16.5C9.5 13.8 11.8 12.2 14.2 10.6C16.1 9.3 17.3 8.1 18 7C18.7 8.1 19.9 9.3 21.8 10.6C24.2 12.2 26.5 13.8 26.5 16.5V27"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 27V20C14.5 18.2 16 17 18 16C20 17 21.5 18.2 21.5 20V27"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="7.5"
        y1="27"
        x2="28.5"
        y2="27"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("aangan-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("aangan-theme", "light");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
        <a
          href="#"
          className="group flex items-center gap-3 text-ink"
          aria-label={siteConfig.brand.name}
        >
          <HaveliEmblem />
          <span className="flex flex-col">
            <span className="font-display text-xl font-medium tracking-tight leading-none">
              {siteConfig.brand.name}
            </span>
            <span className="mt-1 text-xs font-medium text-muted">
              {siteConfig.brand.locationLabel}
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
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark
                ? "Switch to Sunlit Courtyard light mode"
                : "Switch to Lantern Night dark mode"
            }
            title={isDark ? "Sunlit Courtyard" : "Lantern Night"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface/80 text-ink transition-colors hover:border-indigo hover:text-indigo"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#enquiry"
            className="hidden rounded-full bg-indigo px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teak sm:inline-flex"
          >
            {siteConfig.navigation.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface/80 text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-hairline bg-canvas px-5 py-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {siteConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-hairline/70 py-3 font-display text-xl text-ink transition-colors hover:text-indigo"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enquiry"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-indigo px-6 py-3.5 text-sm font-semibold text-white"
            >
              {siteConfig.navigation.ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
