"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";

export function Header() {
  const [isDark, setIsDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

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
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
        <a
          href="#"
          className="group flex items-center gap-3.5 text-ink"
          aria-label={siteConfig.brand.name}
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center border border-brass/70 bg-surface font-display text-lg font-medium text-brass transition-colors group-hover:border-indigo group-hover:text-indigo"
          >
            {siteConfig.brand.monogram}
          </span>
          <span className="flex flex-col">
            <span className="font-display text-xl font-medium tracking-tight leading-none">
              {siteConfig.brand.name}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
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
                : "Switch to Lantern Jharokha dark mode"
            }
            title={isDark ? "Sunlit Courtyard (Light)" : "Lantern Jharokha (Dark)"}
            className="flex h-10 w-10 items-center justify-center border border-hairline bg-surface/70 text-ink transition-colors hover:border-brass hover:text-brass"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#enquiry"
            className="hidden border border-indigo bg-indigo px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-teak hover:border-teak sm:inline-flex"
          >
            {siteConfig.navigation.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center border border-hairline bg-surface/70 text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-hairline bg-canvas px-4 py-6 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {siteConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-hairline/70 pb-3 font-display text-xl text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enquiry"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center bg-indigo px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
            >
              {siteConfig.navigation.ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
