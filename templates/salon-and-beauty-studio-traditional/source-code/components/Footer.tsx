"use client";

import React from "react";
import { MessageCircle, Sun, Moon } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useTheme } from "@/components/ThemeProvider";

export function Footer() {
  const { mode, toggleTheme } = useTheme();

  return (
    <footer className="bg-surface/70 text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-border">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-3xl font-semibold text-ink">
              {siteConfig.brand.name}
            </p>
            <p className="font-display italic text-base text-muted">
              {siteConfig.brand.tagline}
            </p>
            <p className="text-sm leading-relaxed text-muted max-w-md pt-2">
              {siteConfig.footer.editorialNote}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
              Index
            </p>
            <ul className="space-y-2 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
              Concierge & Editions
            </p>
            <p className="text-sm text-muted">{siteConfig.contact.address}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accentInk font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-border bg-canvas font-mono text-[11px] uppercase tracking-[0.14em] text-ink hover:border-ink"
              >
                {mode === "dark" ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                    <span>{siteConfig.theme.lightLabel}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-plum" aria-hidden="true" />
                    <span>{siteConfig.theme.darkLabel}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-muted">
          <span>{siteConfig.footer.copyright}</span>
          <span>
            {siteConfig.brand.editionLabel} · {siteConfig.contact.instagramHandle}
          </span>
        </div>
      </div>
    </footer>
  );
}
