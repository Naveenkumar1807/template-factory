"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/theme";

interface VisitAndBookSectionProps {
  preselectedProgram: string;
}

export function VisitAndBookSection({ preselectedProgram }: VisitAndBookSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState(preselectedProgram || "First Courtyard Trial (₹499)");
  const [preferredTime, setPreferredTime] = useState("Morning (06:00 AM – 10:30 AM)");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [passCode, setPassCode] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedProgram) {
      setProgram(preselectedProgram);
    }
  }, [preselectedProgram]);

  const programOptions = [
    "First Courtyard Trial (₹499)",
    "8-Class Rhythm Pack (₹3,600)",
    "Unlimited Sadhana Pass (₹5,400)",
    ...siteConfig.scheduleSection.sessions.map(
      (s) => `${s.time} — ${s.title} (${s.instructor})`
    ),
    ...siteConfig.retreatsSection.retreats.map((r) => `${r.title} (${r.dates})`),
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");
    if (trimmedName.length < 2) {
      setError("Please enter your full name so we can label your mat.");
      return;
    }
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit WhatsApp / mobile number.");
      return;
    }
    setError("");
    const randomPass = `PV-${Math.floor(1000 + Math.random() * 9000)}`;
    setPassCode(randomPass);
  };

  const whatsappConfirmMsg = `Namaste Prana Vihara! Sadhana Pass ${
    passCode ?? "New Enquiry"
  } — Name: ${name || "Guest"}, Phone: ${phone || "N/A"}, Program: ${program}, Window: ${preferredTime}.${
    notes ? ` Note: ${notes}` : ""
  }`;

  return (
    <section id="visit" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-saffron">
            {siteConfig.bookingSection.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {siteConfig.bookingSection.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {siteConfig.bookingSection.intro}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Trial Mat & Retreat Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
              {passCode ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-8 w-8 text-peacock" />
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-peacock">
                        Courtyard Mat Request Ready
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        Pass {passCode}
                      </h3>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border bg-surface p-4 text-sm space-y-1.5">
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
                      className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-xs font-semibold text-white shadow-sm hover:-translate-y-0.5 transition-transform"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirm on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setPassCode(null)}
                      className="rounded-full border border-border bg-surface px-5 py-3 text-xs font-medium text-ink hover:border-saffron"
                    >
                      Edit Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="pv-name" className="block text-xs font-semibold text-ink">
                      Full Name
                    </label>
                    <input
                      id="pv-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Krishnamurthy"
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-saffron focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pv-phone" className="block text-xs font-semibold text-ink">
                        WhatsApp / Mobile (+91)
                      </label>
                      <input
                        id="pv-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98450 00000"
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-saffron focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="pv-window" className="block text-xs font-semibold text-ink">
                        Preferred Timing
                      </label>
                      <select
                        id="pv-window"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-saffron focus:outline-none"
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
                    <label htmlFor="pv-program" className="block text-xs font-semibold text-ink">
                      Class, Pass or Retreat
                    </label>
                    <select
                      id="pv-program"
                      value={program}
                      onChange={(e) => setProgram(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-saffron focus:outline-none"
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
                    <label htmlFor="pv-notes" className="block text-xs font-semibold text-ink">
                      Injuries, experience or questions (optional)
                    </label>
                    <textarea
                      id="pv-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Complete beginner, stiff lower back, looking for morning breathwork..."
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-saffron focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-magenta">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="rounded-full bg-saffron px-6 py-3 text-xs font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    >
                      Generate Sadhana Pass
                    </button>
                    <a
                      href={buildWhatsAppUrl(whatsappConfirmMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-xs font-semibold text-ink hover:border-peacock"
                    >
                      <MessageCircle className="h-4 w-4 text-peacock" />
                      {siteConfig.bookingSection.whatsappButtonLabel}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Courtyard Address, Timings & Google Maps Embed */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-magenta">
                    <MapPin className="h-3.5 w-3.5" />
                    Courtyard Address
                  </p>
                  <address className="mt-2.5 not-italic text-sm leading-relaxed text-ink">
                    {siteConfig.contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <p className="mt-2 text-xs text-muted">{siteConfig.contact.landmark}</p>

                  <a
                    href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                    className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold text-ink hover:text-saffron"
                  >
                    <Phone className="h-3.5 w-3.5 text-saffron" />
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>

                <div>
                  <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-peacock">
                    <Clock className="h-3.5 w-3.5" />
                    Shala Hours
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {siteConfig.contact.timings.map((t) => (
                      <li key={t.label} className="text-xs">
                        <span className="block font-medium text-ink">{t.label}</span>
                        <span className="font-mono text-muted">{t.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <span className="font-mono text-xs text-muted">
                  Indiranagar 100 Feet Road · Map
                </span>
                <a
                  href={siteConfig.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-saffron hover:underline"
                >
                  Open Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <iframe
                title={`${siteConfig.brand.name} Location Map`}
                src={siteConfig.contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 sm:h-72"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
