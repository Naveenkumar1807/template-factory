"use client";

import { useEffect, useState } from "react";
import {
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { useEnquiry } from "./EnquiryContext";
import { useToast } from "./Toast";
import { Reveal } from "./Reveal";

interface FormErrors {
  name?: string;
  phone?: string;
  guests?: string;
  message?: string;
}

export function LocationAndEnquiry() {
  const { prefill } = useEnquiry();
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState(
    siteConfig.enquirySection.eventTypes[0]
  );
  const [guests, setGuests] = useState("15");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setEventType(prefill.eventType);
    setMessage(prefill.planSummary);
    setSubmitted(false);
    setErrors({});
  }, [prefill]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      next.phone = "Enter a valid 10-digit Indian phone or WhatsApp number.";
    }
    const guestCount = Number(guests);
    if (!Number.isFinite(guestCount) || guestCount < 1) {
      next.guests = "Enter estimated guest or meal count (at least 1).";
    }
    if (message.trim().length < 10) {
      next.message =
        "Share a brief note on your date, cuisine preference, or spice level.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      showToast("Please check the highlighted enquiry fields.", "error");
      return;
    }

    setSubmitted(true);
    showToast(
      "Enquiry received! Our Hauz Khas catering desk will reply shortly."
    );
  };

  const buildWhatsappEnquiryHref = () => {
    const text = [
      `Namaste *${siteConfig.brand.name}*! Catering / Tiffin Enquiry:`,
      `• Name: ${name.trim() || "Guest"}`,
      `• Phone: ${phone.trim() || "Provided on chat"}`,
      `• Occasion / Plan: ${eventType}`,
      `• Guests / Meals: ${guests}`,
      `• Notes: ${message.trim() || "Requesting tasting menu & quote"}`,
    ].join("\n");

    return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  return (
    <section
      id="enquiry"
      className="border-b border-hairline bg-surface/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl border-b border-hairline pb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-crimson">
              {siteConfig.enquirySection.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {siteConfig.enquirySection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {siteConfig.enquirySection.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Validated Catering & Tiffin Enquiry Form */}
          <div className="rounded-3xl bg-card p-6 shadow-sm sm:p-8 lg:col-span-6">
            <h3 className="font-display text-2xl font-bold text-ink">
              Book Catering or a Weekly Tiffin
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              We respond within 30 minutes during kitchen hours.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-medium text-ink"
                  >
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Kapoor"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-base text-ink placeholder:text-muted focus:border-crimson focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-crimson">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-medium text-ink"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98110 45678"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-base text-ink placeholder:text-muted focus:border-crimson focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-crimson">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-event"
                    className="block text-sm font-medium text-ink"
                  >
                    Occasion or Plan
                  </label>
                  <select
                    id="enquiry-event"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-base text-ink focus:border-crimson focus:outline-none"
                  >
                    {siteConfig.enquirySection.eventTypes.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-guests"
                    className="block text-sm font-medium text-ink"
                  >
                    Guests / Boxes
                  </label>
                  <input
                    id="enquiry-guests"
                    type="number"
                    min={1}
                    max={500}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    aria-invalid={Boolean(errors.guests)}
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-base tabular-nums text-ink focus:border-crimson focus:outline-none"
                  />
                  {errors.guests && (
                    <p className="mt-1 text-xs font-medium text-crimson">
                      {errors.guests}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-sm font-medium text-ink"
                >
                  Menu &amp; Dietary Notes
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Preferred date, Veg / Non-Veg / Jain split, or delivery neighbourhood..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-base text-ink placeholder:text-muted focus:border-crimson focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-crimson">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3 text-sm font-semibold text-white transition hover:bg-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Catering Request</span>
                </button>

                <a
                  href={buildWhatsappEnquiryHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:border-leaf hover:text-leaf focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
                >
                  <MessageCircle className="h-4 w-4 text-leaf" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="rounded-xl border border-leaf/40 bg-leaf/10 p-4 text-sm text-ink"
                >
                  Thank you, <strong>{name}</strong>. Your enquiry for{" "}
                  <strong>{eventType}</strong> ({guests} guests/boxes) is ready
                  with our Hauz Khas kitchen desk. You can also tap{" "}
                  <a
                    href={buildWhatsappEnquiryHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline hover:text-crimson"
                  >
                    Send via WhatsApp
                  </a>{" "}
                  for instant confirmation.
                </div>
              )}
            </form>
          </div>

          {/* Right: Google Maps Embed + South Delhi Dispatch Info */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl bg-card p-2 shadow-sm">
              <iframe
                title={`${siteConfig.brand.name} Google Maps Location`}
                src={siteConfig.enquirySection.googleMapsEmbedUrl}
                className="h-[320px] w-full rounded-2xl border-0 grayscale-[20%] contrast-[1.04] sm:h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="rounded-3xl bg-card p-6 shadow-sm sm:p-7">
              <p className="text-sm font-semibold text-ink">
                35–40 Min Express Delivery Zones
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {siteConfig.enquirySection.serviceableAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-hairline bg-surface px-3 py-1 text-xs font-medium text-ink"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-hairline pt-5 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ink">
                      Hauz Khas Dispatch Counter
                    </p>
                    {siteConfig.contact.addressLines.map((line) => (
                      <p key={line} className="text-muted">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ink">Kitchen Hours</p>
                    {siteConfig.contact.hours.map((slot) => (
                      <p key={slot.days} className="text-muted">
                        <span className="font-medium text-ink">{slot.days}:</span>{" "}
                        {slot.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-sm font-semibold text-ink transition hover:border-crimson hover:text-crimson"
                >
                  <Phone className="h-4 w-4 text-crimson" aria-hidden="true" />
                  <span className="tabular-nums">{siteConfig.contact.phone}</span>
                </a>
                <a
                  href={siteConfig.enquirySection.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-4 py-2 text-sm font-medium text-muted transition hover:border-crimson hover:text-crimson"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
