"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";

export function ReservationFooter() {
  const { contact, brand, footer } = siteConfig;
  const [guestName, setGuestName] = useState("");
  const [partySize, setPartySize] = useState(contact.guestOptions[0] ?? "2 Guests");
  const [timeSlot, setTimeSlot] = useState(contact.timeSlots[2] ?? "7:00 PM");

  const bookingMessage = [
    contact.whatsappDefaultMessage,
    `Name: ${guestName.trim() || "Guest"}`,
    `Party: ${partySize}`,
    `Preferred Time: ${timeSlot} (Service 12pm-11pm)`,
  ].join("\n");

  return (
    <footer
      id="reserve"
      className="border-t border-[#F5EFE6]/15 bg-[#0C0A09] pt-20 pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-12 border-b border-[#F5EFE6]/15 pb-16 lg:grid-cols-12">
          {/* Interactive Reservation Block */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E85D2A]">
              {contact.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-[#F5EFE6] sm:text-5xl">
              {contact.heading}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F5EFE6]/75 sm:text-base">
              {contact.subheading}
            </p>

            <div className="mt-8 space-y-6 rounded-2xl border border-[#F5EFE6]/15 bg-[#14110F] p-6 shadow-xl sm:p-8">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                  Select Seating
                </span>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {contact.guestOptions.map((option) => {
                    const active = partySize === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPartySize(option)}
                        className={`rounded-full border px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D2A] ${
                          active
                            ? "btn-ember border-transparent"
                            : "border-[#F5EFE6]/15 bg-[#0C0A09]/60 text-[#F5EFE6]/85 hover:border-[#C9A227]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                  Evening &amp; Lunch Slots (12pm–11pm)
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {contact.timeSlots.map((slot) => {
                    const active = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] ${
                          active
                            ? "border-[#C9A227] bg-[#C9A227] font-semibold text-[#0C0A09]"
                            : "border-[#F5EFE6]/15 bg-[#0C0A09]/60 text-[#F5EFE6]/80 hover:border-[#F5EFE6]/40"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="reserve-guest-name"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]"
                >
                  Your Name
                </label>
                <input
                  id="reserve-guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Arjun / Meenakshi"
                  className="mt-2 w-full rounded-xl border border-[#F5EFE6]/20 bg-[#0C0A09] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#F5EFE6]/45 focus:border-[#E85D2A] focus:outline-none focus:ring-2 focus:ring-[#E85D2A]/30"
                />
              </div>

              <a
                href={buildWhatsAppUrl(bookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ember group inline-flex w-full items-center justify-between rounded-full px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]"
              >
                <span>Confirm Table via WhatsApp</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0C0A09]/15 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          {/* Coimbatore Location, Timings 12pm-11pm & Google Map */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="grid gap-6 rounded-2xl border border-[#F5EFE6]/15 bg-[#14110F] p-6 sm:grid-cols-2">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                  <Clock className="h-4 w-4 text-[#E85D2A]" aria-hidden="true" />
                  <span>{contact.timingsLabel}</span>
                </div>
                <p className="font-display text-2xl text-[#F5EFE6]">
                  12pm – 11pm
                </p>
                <p className="text-xs text-[#F5EFE6]/70">
                  {contact.timingsValue}
                </p>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                  <MapPin className="h-4 w-4 text-[#E85D2A]" aria-hidden="true" />
                  <span>Coimbatore</span>
                </div>
                <p className="text-[#F5EFE6]">{contact.addressLine1}</p>
                <p className="text-xs text-[#F5EFE6]/70">
                  {contact.addressLine2}, {contact.cityPin}
                </p>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-[#E85D2A] hover:text-[#C9A227]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="flex-1 overflow-hidden rounded-2xl border border-[#F5EFE6]/15 bg-[#14110F] p-2">
              <iframe
                title={`Map to ${brand.name}`}
                src={contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[280px] w-full rounded-xl border-0 grayscale sepia-[0.25] brightness-[0.84] contrast-110 transition duration-500 hover:grayscale-0 hover:sepia-0 hover:brightness-100 sm:h-[320px]"
              />
            </div>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="mt-10 flex flex-col justify-between gap-4 text-xs uppercase tracking-[0.16em] text-[#F5EFE6]/65 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-xl font-semibold text-[#F5EFE6]">
              {brand.shortName}
            </span>
            <span>· {footer.tagline}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {footer.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#E85D2A]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
