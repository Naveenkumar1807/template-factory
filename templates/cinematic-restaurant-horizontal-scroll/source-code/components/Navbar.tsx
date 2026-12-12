"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useTheme } from "@/components/ThemeProvider";

function HearthMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5 text-ember"
    >
      <path
        d="M16 3C16 3 23 10.5 23 17.5C23 22.1944 19.866 26 16 26C12.134 26 9 22.1944 9 17.5C9 14.3 10.6 11.4 12.2 9.4C12.2 9.4 12.5 13.4 15.1 14.5C14.3 11.2 16 3 16 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M6 28H26"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { mode, toggleTheme } = useTheme();
  const { brand, navigation } = siteConfig;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
        <a
          href="#"
          className="group flex items-center gap-3 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface transition group-hover:border-ember">
            <HearthMark />
          </span>
          <span className="flex items-baseline gap-2.5">
            <span className="font-display text-2xl font-semibold tracking-wide text-ink">
              {brand.shortName}
            </span>
            <span className="hidden text-xs font-medium uppercase tracking-[0.18em] text-muted sm:inline">
              {brand.city}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navigation.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition hover:text-ember-ink focus:outline-none focus-visible:text-ember-ink"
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
              mode === "dark"
                ? `Switch to ${siteConfig.theme.light.name} light mode`
                : `Switch to ${siteConfig.theme.dark.name} dark mode`
            }
            title={
              mode === "dark"
                ? `${siteConfig.theme.light.name} (Light)`
                : `${siteConfig.theme.dark.name} (Dark)`
            }
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-xs font-semibold text-ink transition hover:border-ember focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
          >
            {mode === "dark" ? (
              <Sun className="h-4 w-4 text-ember" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-ember" aria-hidden="true" />
            )}
            <span className="hidden xl:inline">
              {mode === "dark" ? siteConfig.theme.light.name : siteConfig.theme.dark.name}
            </span>
          </button>

          <a
            href={navigation.ctaHref}
            className="btn-ember group hidden items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember sm:inline-flex"
          >
            <span>{navigation.ctaLabel}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-ember lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line bg-canvas/95 px-4 py-5 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {navigation.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-ink transition hover:bg-surface hover:text-ember-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href={navigation.ctaHref}
              onClick={() => setOpen(false)}
              className="btn-ember mt-3 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold"
            >
              <span>{navigation.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
