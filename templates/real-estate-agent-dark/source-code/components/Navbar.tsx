"use client";

import React, { useState } from "react";
import { Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";
import { useTheme } from "./ThemeProvider";

export function Navbar() {
  const { mode, toggleMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Monogram & Name */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hairline bg-elevated font-mono text-sm font-bold tracking-tight text-copper transition-colors group-hover:border-copper">
            {siteConfig.brand.monogram}
          </span>
          <div className="min-w-0">
            <span className="block font-display text-base font-bold tracking-tight text-ink sm:text-lg">
              {siteConfig.brand.name}
            </span>
            <span className="block truncate font-mono text-[11px] uppercase tracking-wider text-muted">
              {siteConfig.brand.reraId}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink focus:outline-none focus-visible:text-copper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={
              mode === "dark" ? "Switch to light blueprint mode" : "Switch to dark basalt mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-muted transition-colors hover:border-copper hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            {mode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-md border border-copper bg-copper px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{siteConfig.whatsapp.floatingLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile menu"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-surface px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-elevated"
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-copper px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{siteConfig.whatsapp.floatingLabel}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
