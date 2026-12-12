"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Clock, ExternalLink, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatInr } from "@/lib/theme";
import { Reveal } from "@/components/Reveal";

interface VisitAndBookSectionProps {
  preselectedProgram: string;
}

export function VisitAndBookSection({ preselectedProgram }: VisitAndBookSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState(preselectedProgram || "First Courtyard Trial (₹499)");
  const [preferredTime, setPreferredTime] = useState("Morning Sadhana (06:00 AM – 10:30 AM)");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [passCode, setPassCode] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedProgram) {
      setProgram(preselectedProgram);
    }
  }, [preselectedProgram]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const programOptions = [
    ...siteConfig.pricingSection.studioPasses.map(
      (p) => `${p.name} (${formatInr(p.priceInr)})`
    ),
    ...siteConfig.scheduleSection.sessions.map(
      (s) => `${s.time} — ${s.title} (${s.instructor})`
    ),
    ...siteConfig.pricingSection.retreats.map((r) => `${r.title} (${r.dates})`),
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");
    if (trimmedName.length < 2) {
      setError("Please enter your full name so we can reserve your cotton mat.");
      return;
    }
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit WhatsApp or mobile number.");
      return;
    }
    setError("");
    const randomPass = `PV-${Math.floor(1000 + Math.random() * 9000)}`;
    setPassCode(randomPass);
    setToastMessage(`Sadhana Pass ${randomPass} generated for ${trimmedName}.`);
  };

  const whatsappConfirmMsg = `Namaste Prana Vihara! Sadhana Pass ${
    passCode ?? "New Enquiry"
  } — Name: ${name || "Guest"}, Phone: ${phone || "N/A"}, Program: ${program}, Window: ${preferredTime}.${
    notes ? ` Note: ${notes}` : ""
  }`;

  return (
    <section id="visit" className="bg-canvas py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-saffron">
            {siteConfig.bookingSection.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {siteConfig.bookingSection.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            {siteConfig.bookingSection.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Trial Mat & Retreat Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-card p-7 shadow-sm sm:p-9">
              {passCode ? (
                <div className="space-y-6">
                  <div className="flex items-center gap-3.5">
                    <CheckCircle2 className="h-9 w-9 shrink-0 text-saffron" />
                    <div>
                      <p className="text-sm font-semibold text-saffron">
                        Courtyard Mat Request Ready
                      </p>
                      <h3 className="font-display text-2xl font-semibold tabular-nums text-ink">
                        Pass {passCode}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-2 rounded-2xl bg-surface p-5 text-base">
                    <p>
                      <span className="text-muted">Practitioner:</span>{" "}
                      <strong className="text-ink">{name}</strong>
                    </p>
                    <p>
                      <span className="text-muted">Selection:</span>{" "}
                      <strong className="text-ink">{program}</strong>
                    </p>
                    <p>
                      <span className="text-muted">Preferred Window:</span>{" "}
                      <strong className="text-ink">{preferredTime}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(whatsappConfirmMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-on-saffron shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirm on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setPassCode(null)}
                      className="rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-saffron"
                    >
                      Edit Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label htmlFor="pv-name" className="block text-sm font-semibold text-ink">
                      Full Name
                    </label>
                    <input
                      id="pv-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Krishnamurthy"
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-saffron focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pv-phone" className="block text-sm font-semibold text-ink">
                        WhatsApp / Mobile (+91)
                      </label>
                      <input
                        id="pv-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98450 00000"
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-saffron focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="pv-window" className="block text-sm font-semibold text-ink">
                        Preferred Timing
                      </label>
                      <select
                        id="pv-window"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-3 text-base text-ink focus:border-saffron focus:outline-none"
                      >
                        {siteConfig.contact.timings.map((t) => (
                          <option key={t.label} value={`${t.label} (${t.value})`}>
                            {t.label} ({t.value})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pv-program" className="block text-sm font-semibold text-ink">
                      Class, Pass or Retreat
                    </label>
                    <select
                      id="pv-program"
                      value={program}
                      onChange={(e) => setProgram(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-3 text-base text-ink focus:border-saffron focus:outline-none"
                    >
                      {!programOptions.includes(program) && (
                        <option value={program}>{program}</option>
                      )}
                      {programOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="pv-notes" className="block text-sm font-semibold text-ink">
                      Injuries, experience or questions (optional)
                    </label>
                    <textarea
                      id="pv-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Complete beginner, stiff lower back, looking for morning breathwork..."
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-saffron focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-semibold text-saffron">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="rounded-full bg-saffron px-7 py-3.5 text-sm font-semibold text-on-saffron shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    >
                      Generate Sadhana Pass
                    </button>
                    <a
                      href={buildWhatsAppUrl(whatsappConfirmMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-saffron"
                    >
                      <MessageCircle className="h-4 w-4 text-saffron" />
                      {siteConfig.bookingSection.whatsappButtonLabel}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Courtyard Address, Timings & Google Maps Embed */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl bg-card p-7 shadow-sm sm:p-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-saffron">
                    <MapPin className="h-4 w-4" />
                    Courtyard Address
                  </p>
                  <address className="mt-3 not-italic text-base leading-relaxed text-ink">
                    {siteConfig.contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <p className="mt-2 text-sm text-muted">{siteConfig.contact.landmark}</p>

                  <a
                    href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold tabular-nums text-ink hover:text-saffron"
                  >
                    <Phone className="h-4 w-4 text-saffron" />
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-saffron">
                    <Clock className="h-4 w-4" />
                    Shala Hours
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {siteConfig.contact.timings.map((t) => (
                      <li key={t.label} className="text-sm">
                        <span className="block font-semibold text-ink">{t.label}</span>
                        <span className="tabular-nums text-muted">{t.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl bg-card shadow-sm">
              <div className="flex items-center justify-between border-b border-border px-6 py-3.5">
                <span className="text-sm font-medium text-muted">
                  Indiranagar 100 Feet Road · Map
                </span>
                <a
                  href={siteConfig.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron hover:underline"
                >
                  Open Directions
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <iframe
                title={`${siteConfig.brand.name} Location Map`}
                src={siteConfig.contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-6 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-saffron/40 bg-card px-4 py-3.5 text-sm font-medium text-ink shadow-xl"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-saffron" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="ml-2 rounded-lg p-1 text-muted hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
