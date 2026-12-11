"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatBookingMessage } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

interface BookingConciergeProps {
  selectedService: string;
}

export function BookingConcierge({ selectedService }: BookingConciergeProps) {
  const { booking, contact, serviceMenu, bridalEditions, stylists } = siteConfig;

  const allServiceOptions = useMemo(() => {
    const items = serviceMenu.categories.flatMap((c) =>
      c.items.map((item) => item.name)
    );
    const packages = bridalEditions.packages.map((pkg) => pkg.name);
    return [...items, ...packages];
  }, [serviceMenu.categories, bridalEditions.packages]);

  const [clientName, setClientName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(
    selectedService || allServiceOptions[0] || ""
  );
  const [stylist, setStylist] = useState("Any Available Master Artisan");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(booking.timeSlots[1] ?? "11:30 AM");
  const [notes, setNotes] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmittedUrl(null);
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = formatBookingMessage({
      clientName: clientName.trim(),
      phone: phone.trim(),
      service,
      stylist,
      date,
      timeSlot,
      notes,
    });
    const url = buildWhatsAppUrl(message);
    setSubmittedSummary(message);
    setSubmittedUrl(url);
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="border-b border-border bg-canvas"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        <Reveal>
          <div className="flex items-center gap-4 mb-5">
            <span className="font-mono text-xs tracking-[0.2em] text-accent">
              {booking.sectionIndex}
            </span>
            <span className="h-[1px] w-10 bg-border" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
              {booking.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-8 border-b border-border">
            <div className="lg:col-span-6">
              <h2
                id="booking-title"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-ink"
              >
                {booking.title}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {booking.subtitle}
              </p>
            </div>
          </div>

          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 cols: Appointment Form */}
            <div className="lg:col-span-7 border border-border bg-card p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-2"
                    >
                      Guest Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      className="w-full px-3.5 py-2.5 bg-canvas border border-border text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-2"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 bg-canvas border border-border text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-2"
                    >
                      Ritual or Trousseau Edition
                    </label>
                    <select
                      id="booking-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-canvas border border-border text-sm text-ink focus:outline-none focus:border-accent"
                    >
                      {!allServiceOptions.includes(service) && service && (
                        <option value={service}>{service}</option>
                      )}
                      {allServiceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-stylist"
                      className="block font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-2"
                    >
                      Preferred Artisan
                    </label>
                    <select
                      id="booking-stylist"
                      value={stylist}
                      onChange={(e) => setStylist(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-canvas border border-border text-sm text-ink focus:outline-none focus:border-accent"
                    >
                      <option value="Any Available Master Artisan">
                        Any Available Master Artisan
                      </option>
                      {stylists.profiles.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} ({s.role.split("&")[0].trim()})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-2"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-canvas border border-border text-sm text-ink focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-2">
                      Preferred Time Slot
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {booking.timeSlots.map((slot) => {
                        const selected = slot === timeSlot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={`px-2 py-2 text-xs font-mono border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                              selected
                                ? "bg-ink text-canvas border-ink"
                                : "bg-canvas text-ink border-border hover:border-ink/50"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-2"
                  >
                    Hair / Skin Sensitivities or Event Notes
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share bridal date, textile colours, or scalp sensitivities..."
                    className="w-full px-3.5 py-2.5 bg-canvas border border-border text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accentInk font-mono text-xs uppercase tracking-[0.16em] hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Prepare WhatsApp Request</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-muted hover:text-ink underline underline-offset-4"
                  >
                    <span>Or open instant WhatsApp chat</span>
                  </a>
                </div>
              </form>

              {submittedUrl && submittedSummary && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 border border-accent bg-surface p-5 space-y-3"
                >
                  <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-[0.14em]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Booking Request Ready for WhatsApp</span>
                  </div>
                  <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-ink bg-canvas p-3 border border-border">
                    {submittedSummary}
                  </pre>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-accentInk font-mono text-xs uppercase tracking-[0.14em]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp Now</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              <p className="mt-6 pt-4 border-t border-border text-xs text-muted">
                {booking.visitNotes}
              </p>
            </div>

            {/* Right 5 cols: Visit Details & Google Maps Embed */}
            <aside id="visit" className="lg:col-span-5 space-y-6">
              <div className="border border-border bg-surface/60 p-6 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
                  Visit the Sanctuary
                </p>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-accent shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-ink">{contact.address}</p>
                      <p className="text-muted text-xs mt-1">{contact.landmark}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-accent shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <dl className="w-full space-y-1.5">
                      {contact.hours.map((row) => (
                        <div
                          key={row.days}
                          className="flex justify-between gap-4 text-xs sm:text-sm"
                        >
                          <dt className="text-muted">{row.days}</dt>
                          <dd className="font-mono text-ink text-right">
                            {row.time}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="flex items-center gap-3 pt-2 border-t border-border">
                    <Phone
                      className="w-4 h-4 text-accent shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${contact.phoneDisplay.replace(/\s+/g, "")}`}
                      className="font-mono text-sm text-ink hover:text-accent transition-colors"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail
                      className="w-4 h-4 text-accent shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-sm text-ink hover:text-accent transition-colors"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="border border-border bg-card p-3">
                <div className="relative w-full h-64 bg-surface overflow-hidden border border-border/70">
                  <iframe
                    title={`${siteConfig.brand.name} Jaipur Location Map`}
                    src={contact.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
                <div className="pt-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    C-Scheme · Jaipur
                  </span>
                  <a
                    href={contact.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent hover:underline"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
