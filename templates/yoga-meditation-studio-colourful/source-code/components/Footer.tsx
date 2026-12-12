"use client";

import React from "react";
import { siteConfig } from "@/site.config";
import { BrandMark } from "@/components/Navbar";
import { buildWhatsAppUrl } from "@/lib/theme";

export function Footer() {
  return (
    <footer id="site-footer" className="border-t border-border bg-surface">
      <div className="h-1 w-full bg-saffron" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-start gap-3.5">
            <BrandMark />
            <div>
              <p className="font-display text-xl font-semibold text-ink">{siteConfig.brand.name}</p>
              <p className="text-sm text-muted">
                {siteConfig.brand.tagline} · {siteConfig.brand.city}
              </p>
              <p className="mt-2 text-sm font-medium text-saffron">{siteConfig.footer.mantra}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-2.5 text-sm font-medium text-muted">
            {siteConfig.navigation.links.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-saffron">
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-saffron hover:underline"
            >
              WhatsApp Desk
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border pt-6 text-sm text-muted sm:flex-row">
          <p>{siteConfig.footer.copyright}</p>
          <p>{siteConfig.footer.quickNote}</p>
        </div>
      </div>
    </footer>
  );
}
