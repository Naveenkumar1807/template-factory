"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatBookingMessage } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

interface BookingConciergeProps {
  selectedService: string;
  onNotify: (title: string, description?: string) => void;
}

interface FormErrors {
  clientName?: string;
  phone?: string;
  date?: string;
}

export function BookingConcierge({
  selectedService,
  onNotify,
}: BookingConciergeProps) {
  const { booking, contact, serviceMenu, bridalEditions, stylists } =
    siteConfig;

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
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmittedUrl(null);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (clientName.trim().length < 2) {
      nextErrors.clientName = "Please enter your full name (at least 2 characters).";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8) {
      nextErrors.phone = "Please enter a valid 8–15 digit phone or WhatsApp number.";
    }
    if (date) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(`${date}T00:00:00`);
      if (chosen < today) {
        nextErrors.date = "Please choose today or an upcoming date.";
      }
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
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
    onNotify(
      "WhatsApp brief prepared",
      `Ready to send your ${service} request to our C-Scheme desk.`
    );
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="bg-surface/65 py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-accent mb-3">
              {booking.eyebrow}
            </p>
            <h2
              id="booking-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-ink"
            >
              {booking.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
              {booking.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 cols: Validated Appointment Form */}
            <div className="lg:col-span-7 rounded-3xl bg-card p-6 sm:p-8 lg:p-10 shadow-sm">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      Guest Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.clientName)}
                      aria-describedby={
                        errors.clientName ? "booking-name-error" : undefined
                      }
                      value={clientName}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        if (errors.clientName) {
                          setErrors((prev) => ({ ...prev, clientName: undefined }));
                        }
                      }}
                      placeholder="e.g. Ananya Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-surface/70 border border-border text-base text-ink placeholder:text-muted/65 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                    {errors.clientName && (
                      <p
                        id="booking-name-error"
                        className="mt-1.5 text-xs font-medium text-accent"
                      >
                        {errors.clientName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      Phone / WhatsApp <span className="text-accent">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "booking-phone-error" : undefined
                      }
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-surface/70 border border-border text-base text-ink placeholder:text-muted/65 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                    {errors.phone && (
                      <p
                        id="booking-phone-error"
                        className="mt-1.5 text-xs font-medium text-accent"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      Ritual or Trousseau Edition
                    </label>
                    <select
                      id="booking-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-surface/70 border border-border text-base text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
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
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      Preferred Artisan
                    </label>
                    <select
                      id="booking-stylist"
                      value={stylist}
                      onChange={(e) => setStylist(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-surface/70 border border-border text-base text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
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
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={
                        errors.date ? "booking-date-error" : undefined
                      }
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) {
                          setErrors((prev) => ({ ...prev, date: undefined }));
                        }
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-surface/70 border border-border text-base text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                    {errors.date && (
                      <p
                        id="booking-date-error"
                        className="mt-1.5 text-xs font-medium text-accent"
                      >
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-ink mb-2">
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
                            className={`px-2 py-2.5 rounded-xl text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                              selected
                                ? "bg-accent text-accentInk shadow-sm"
                                : "bg-surface text-ink hover:bg-border/60"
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
                    className="block text-sm font-medium text-ink mb-2"
                  >
                    Hair / Skin Sensitivities or Event Notes
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share bridal date, textile colours, or scalp sensitivities..."
                    className="w-full px-4 py-3 rounded-xl bg-surface/70 border border-border text-base text-ink placeholder:text-muted/65 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-accentInk text-sm font-semibold hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Prepare WhatsApp Brief</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-muted hover:text-accent underline underline-offset-4 transition-colors"
                  >
                    Or start instant WhatsApp chat
                  </a>
                </div>
              </form>

              {submittedUrl && submittedSummary && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-7 rounded-2xl bg-surface p-6 space-y-4"
                >
                  <div className="flex items-center gap-2 text-accent text-sm font-semibold">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Booking Brief Ready for WhatsApp</span>
                  </div>
                  <div className="whitespace-pre-wrap rounded-xl bg-card p-4 text-sm leading-relaxed text-ink">
                    {submittedSummary}
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accentInk text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp Now</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}

              <p className="mt-6 pt-5 border-t border-border/60 text-sm text-muted">
                {booking.visitNotes}
              </p>
            </div>

            {/* Right 5 cols: Visit Details & Google Maps Embed */}
            <aside id="visit" className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-card p-6 sm:p-8 shadow-sm space-y-5">
                <p className="text-sm font-semibold text-accent">
                  Visit the Sanctuary
                </p>

                <div className="space-y-4 text-sm sm:text-base">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-5 h-5 text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-ink">{contact.address}</p>
                      <p className="text-muted text-sm mt-1">
                        {contact.landmark}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-5 h-5 text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <dl className="w-full space-y-2">
                      {contact.hours.map((row) => (
                        <div
                          key={row.days}
                          className="flex justify-between gap-4 text-sm"
                        >
                          <dt className="text-muted">{row.days}</dt>
                          <dd className="font-medium text-ink text-right">
                            {row.time}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-border/60">
                    <Phone
                      className="w-4 h-4 text-accent shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${contact.phoneDisplay.replace(/\s+/g, "")}`}
                      className="font-medium text-ink hover:text-accent transition-colors"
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
                      className="text-ink hover:text-accent transition-colors"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="rounded-3xl bg-card p-3 shadow-sm">
                <div className="relative w-full h-64 rounded-2xl bg-surface overflow-hidden">
                  <iframe
                    title={`${siteConfig.brand.name} Jaipur Location Map`}
                    src={contact.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
                <div className="pt-3 px-2 pb-1 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-muted">
                    {siteConfig.brand.city}
                  </span>
                  <a
                    href={contact.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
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
