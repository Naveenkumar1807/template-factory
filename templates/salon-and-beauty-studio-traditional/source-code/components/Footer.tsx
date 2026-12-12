"use client";

import React from "react";
import { Instagram, MessageCircle, Moon, Sun } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useTheme } from "@/components/ThemeProvider";
import { BrandEmblem } from "@/components/Navbar";

export function Footer() {
  const { mode, toggleTheme } = useTheme();

  return (
    <footer
      id="site-footer"
      className="bg-canvas border-t border-border/70 text-ink"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border/60">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandEmblem />
              <p className="font-display text-3xl font-semibold text-ink">
                {siteConfig.brand.name}
              </p>
            </div>
            <p className="font-display italic text-lg text-muted">
              {siteConfig.brand.tagline}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted max-w-md">
              {siteConfig.footer.editorialNote}
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="text-sm font-semibold text-accent">Explore</p>
            <ul className="space-y-2.5 text-sm sm:text-base">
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
              <li>
                <a
                  href="#booking"
                  className="text-muted hover:text-accent transition-colors"
                >
                  Reserve
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="text-sm font-semibold text-accent">
              Jaipur Sanctuary
            </p>
            <p className="text-sm sm:text-base text-muted">
              {siteConfig.contact.address}
            </p>
            <p className="text-sm text-muted">
              {siteConfig.contact.phoneDisplay} · {siteConfig.contact.email}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accentInk text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${siteConfig.contact.instagramHandle} on Instagram`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface text-sm font-medium text-ink hover:bg-border/60 transition-colors"
              >
                <Instagram className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>{siteConfig.contact.instagramHandle}</span>
              </a>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface text-sm font-medium text-ink hover:bg-border/60 transition-colors"
              >
                {mode === "dark" ? (
                  <>
                    <Sun className="w-4 h-4 text-secondary" aria-hidden="true" />
                    <span>{siteConfig.theme.lightLabel}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-accent" aria-hidden="true" />
                    <span>{siteConfig.theme.darkLabel}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-muted">
          <span>{siteConfig.footer.copyright}</span>
          <span>
            {siteConfig.brand.established} · {siteConfig.brand.city}
          </span>
        </div>
      </div>
    </footer>
  );
}
