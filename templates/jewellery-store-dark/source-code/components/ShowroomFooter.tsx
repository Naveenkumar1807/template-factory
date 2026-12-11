"use client";

import React from "react";
import { MapPin, Clock, Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ScrollReveal } from "./ScrollReveal";
import { buildWhatsAppUrl, type EnquiryContext } from "./WhatsAppModal";

interface ShowroomFooterProps {
  onOpenEnquiry: (ctx: EnquiryContext) => void;
}

export function ShowroomFooter({ onOpenEnquiry }: ShowroomFooterProps) {
  const { showroom, contact, brand, footer } = siteConfig;

  return (
    <footer id="showroom" className="bg-onyx text-ivory">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Showroom Details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-px bg-brass" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
                    PRIVATE SALON & APPOINTMENTS
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl leading-[1.06]">
                  {showroom.title}
                </h2>
                <p className="text-sm text-ash leading-relaxed">
                  {showroom.privateViewingNote}
                </p>
              </div>

              <div className="space-y-5 border-t border-hairline pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brass mt-1 shrink-0" />
                  <div className="space-y-0.5 text-ivory">
                    {showroom.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-brass mt-1 shrink-0" />
                  <div className="space-y-1 text-ash font-mono text-xs">
                    <p className="text-ivory">{showroom.hours.weekdays}</p>
                    <p>{showroom.hours.sunday}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono text-xs">
                  <a
                    href={`tel:${contact.displayPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 text-ivory hover:text-brass transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-brass" />
                    <span>{contact.displayPhone}</span>
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 text-ivory hover:text-brass transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-brass" />
                    <span>{contact.email}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry({
                      title: `${showroom.title} — Private Viewing`,
                      prefillMessage: `Namaste ${brand.name}, I would like to schedule a private viewing at ${showroom.title}.`,
                    })
                  }
                  className="inline-flex items-center gap-2 bg-brass text-[#0D0B0C] px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Salon Visit</span>
                </button>
                <a
                  href={showroom.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-hairline px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory hover:border-brass hover:text-brass transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="lg:col-span-7">
              <div className="h-full min-h-[320px] sm:min-h-[400px] border border-hairline bg-obsidian overflow-hidden flex flex-col">
                <iframe
                  title={`${brand.name} Showroom Location Map`}
                  src={showroom.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full flex-1 min-h-[320px] border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                />
                <div className="px-4 py-2.5 border-t border-hairline flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ash bg-obsidian">
                  <span>{brand.city}</span>
                  <a
                    href={buildWhatsAppUrl(contact.defaultWhatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brass hover:underline"
                  >
                    Request Valet Pin on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Editorial Footer Bar */}
      <div className="border-t border-hairline bg-obsidian">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display text-xl tracking-[0.12em] uppercase text-ivory">
              {brand.name}
            </p>
            <p className="text-xs text-ash">{footer.hallmarkDisclaimer}</p>
            <p className="font-mono text-[11px] text-ash/80">
              {footer.copyrightText}
            </p>
          </div>

          <nav
            aria-label="Footer quick links"
            className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.15em] text-ash"
          >
            {footer.quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-brass transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
