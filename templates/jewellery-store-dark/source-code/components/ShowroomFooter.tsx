"use client";

import React from "react";
import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "./WhatsAppModal";

export function ShowroomFooter() {
  const { brand, contact, footer, showroom } = siteConfig;

  return (
    <footer id="site-footer" className="bg-onyx text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-brass/50 bg-obsidian text-brass"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <polygon points="12 2 20 9 12 22 4 9" />
                  <polyline points="4 9 12 12 20 9" />
                  <line x1="12" y1="2" x2="12" y2="22" />
                </svg>
              </span>
              <span className="font-display text-2xl font-semibold text-ivory">
                {brand.name}
              </span>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-ash sm:text-base">
              {footer.story}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-brass">Explore</h3>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col space-y-2.5">
              {footer.quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-ash transition-colors hover:text-ivory"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="text-sm font-semibold text-brass">
              Concierge & Salon
            </h3>
            <p className="text-sm text-ash">
              {showroom.addressLines.join(", ")}
            </p>
            <div className="flex flex-col space-y-2 pt-1 text-sm">
              <a
                href={`tel:${contact.displayPhone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 text-ivory transition-colors hover:text-brass tabular-nums"
              >
                <Phone className="h-4 w-4 text-brass" aria-hidden="true" />
                <span>{contact.displayPhone}</span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 text-ivory transition-colors hover:text-brass"
              >
                <Mail className="h-4 w-4 text-brass" aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(contact.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-obsidian px-4 py-2 text-sm font-medium text-ivory transition-colors hover:border-brass hover:text-brass"
              >
                <MessageCircle className="h-4 w-4 text-brass" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-obsidian px-4 py-2 text-sm font-medium text-ivory transition-colors hover:border-brass hover:text-brass"
              >
                <Instagram className="h-4 w-4 text-brass" aria-hidden="true" />
                <span>{contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-hairline pt-8 text-sm text-ash sm:flex-row sm:items-center">
          <p>{footer.copyrightText}</p>
          <p className="max-w-xl text-xs leading-relaxed sm:text-right sm:text-sm">
            {footer.hallmarkDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
