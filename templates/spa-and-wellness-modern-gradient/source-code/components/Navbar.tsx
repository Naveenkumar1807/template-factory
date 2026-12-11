"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="glass-nav sticky top-0 z-40 border-b hairline">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
        <a
          href="#"
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <span
            aria-hidden="true"
            className="btn-terracotta h-3 w-3 shrink-0 rounded-full shadow-sm transition group-hover:scale-125"
          />
          <span className="flex items-baseline gap-2.5">
            <span className="font-serif text-2xl tracking-tight text-[var(--color-text)] sm:text-[1.75rem]">
              {siteConfig.brand.shortName}
            </span>
            <span className="hidden font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-muted)] sm:inline">
              {siteConfig.brand.estYear}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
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
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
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
          className="border-t hairline bg-[var(--color-surface)] px-4 pb-6 pt-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {siteConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-alt)]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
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
