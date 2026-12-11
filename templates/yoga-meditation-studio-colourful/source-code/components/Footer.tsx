"use client";

import React from "react";
import { siteConfig } from "@/site.config";
import { BrandMark } from "@/components/Navbar";
import { buildWhatsAppUrl } from "@/lib/theme";

export function Footer() {
  return (
    <footer className="border-t border-border bg-canvas">
      {/* 4-colour Indian handloom border */}
      <div className="grid h-1.5 w-full grid-cols-4" aria-hidden="true">
        <span className="bg-saffron" />
        <span className="bg-magenta" />
        <span className="bg-peacock" />
        <span className="bg-turmeric" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <BrandMark />
            <div>
              <p className="font-display text-xl font-semibold text-ink">{siteConfig.brand.name}</p>
              <p className="text-xs text-muted">{siteConfig.brand.tagline} · {siteConfig.brand.city}</p>
              <p className="mt-2 font-mono text-xs text-saffron">{siteConfig.footer.mantra}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {siteConfig.navigation.links.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-ink transition-colors">
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-peacock hover:underline"
            >
              WhatsApp Desk
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>{siteConfig.footer.copyright}</p>
          <p className="font-mono text-[11px]">{siteConfig.footer.quickNote}</p>
        </div>
      </div>
    </footer>
  );
}
