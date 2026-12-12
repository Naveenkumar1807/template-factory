"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";
import { useToast } from "@/components/Toast";

interface FormErrors {
  name?: string;
  phone?: string;
}

export function LocationContactSection() {
  const { contact, disciplines } = siteConfig;
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(
    disciplines.items[0]?.name ?? "Strength Lab"
  );
  const [slotPref, setSlotPref] = useState("Morning (06:00 – 09:30)");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const digits = phone.replace(/[^\d]/g, "");
    const localDigits =
      digits.startsWith("91") && digits.length === 12
        ? digits.slice(2)
        : digits.startsWith("0") && digits.length === 11
        ? digits.slice(1)
        : digits;

    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[6-9]\d{9}$/.test(localDigits)) {
      nextErrors.phone =
        "Enter a valid 10-digit Indian mobile number (e.g., +91 98450 00000).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast(
        "Check your details",
        "Please fix the highlighted fields before continuing.",
        "info"
      );
      return;
    }

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const msg = `Hi PaceLab Athletic! My name is ${cleanName} (${cleanPhone}). I'd like to book the ₹499 3-day trial pass focusing on ${interest} during ${slotPref}.`;
    const url = buildWhatsAppUrl(msg);
    setSubmittedUrl(url);
    showToast(
      "3-Day Trial Pass Prepared",
      `Handing off ${cleanName}'s ${interest} booking to our Indiranagar WhatsApp desk.`,
      "success"
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="location"
      className="border-b border-border bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                {contact.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {contact.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5">
              {contact.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Validated Trial Pass Form */}
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-border bg-card p-6 sm:p-8">
              <div className="border-b border-border pb-5">
                <span className="inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                  3-Day Intro Pass · ₹499
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink">
                  Book Your Floor Tour &amp; First Lift
                </h3>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="trial-name"
                    className="block text-sm font-semibold text-ink"
                  >
                    Your Name
                  </label>
                  <input
                    id="trial-name"
                    type="text"
                    required
                    placeholder="Rohan Sharma"
                    value={name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "trial-name-error" : undefined}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    className={`mt-2 w-full rounded-xl border bg-surface px-4 py-3 text-base text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.name ? "border-accent" : "border-border"
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="trial-name-error"
                      role="alert"
                      className="mt-1.5 text-sm font-medium text-accent"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="trial-phone"
                    className="block text-sm font-semibold text-ink"
                  >
                    WhatsApp / Mobile (+91)
                  </label>
                  <input
                    id="trial-phone"
                    type="tel"
                    required
                    placeholder="+91 98450 00000"
                    value={phone}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "trial-phone-error" : undefined}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone)
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    className={`mt-2 w-full rounded-xl border bg-surface px-4 py-3 text-base text-ink tabular-nums placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.phone ? "border-accent" : "border-border"
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="trial-phone-error"
                      role="alert"
                      className="mt-1.5 text-sm font-medium text-accent"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="trial-system"
                      className="block text-sm font-semibold text-ink"
                    >
                      Primary Focus
                    </label>
                    <select
                      id="trial-system"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-border bg-surface px-3.5 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                    >
                      {disciplines.items.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="trial-slot"
                      className="block text-sm font-semibold text-ink"
                    >
                      Preferred Window
                    </label>
                    <select
                      id="trial-slot"
                      value={slotPref}
                      onChange={(e) => setSlotPref(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-border bg-surface px-3.5 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                    >
                      <option value="Morning (06:00 – 09:30)">
                        Morning (06:00 – 09:30)
                      </option>
                      <option value="Midday Open Floor (11:00 – 16:00)">
                        Midday (11:00 – 16:00)
                      </option>
                      <option value="Evening (18:00 – 21:00)">
                        Evening (18:00 – 21:00)
                      </option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-base font-semibold text-accentInk transition-colors hover:bg-accentHover focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  <span>Confirm via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                {submittedUrl && (
                  <div className="flex items-start gap-3 rounded-xl border border-accent/35 bg-surface p-4 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="font-semibold">WhatsApp message prepared.</p>
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block text-muted underline hover:text-accent"
                      >
                        Tap here if WhatsApp did not open automatically.
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </Reveal>

          {/* Right: Address Details + Google Maps Embed */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
              <div className="grid grid-cols-1 divide-y divide-border border-b border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-sm font-semibold text-accent">
                    <MapPin className="h-4 w-4" />
                    Studio Address
                  </div>
                  <p className="mt-3 font-display text-xl font-bold text-ink">
                    {contact.addressLine1}
                  </p>
                  <p className="mt-1 text-base text-muted">{contact.addressLine2}</p>
                  <p className="mt-2 text-sm text-muted">{contact.landmark}</p>
                  <a
                    href={contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink underline hover:text-accent"
                  >
                    <span>Open Directions</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-sm font-semibold text-accent">
                    <Clock className="h-4 w-4" />
                    Floor Hours &amp; Desk
                  </div>
                  <dl className="mt-3 space-y-2 text-sm">
                    {contact.hours.map((h) => (
                      <div key={h.label} className="flex justify-between gap-2">
                        <dt className="text-muted">{h.label}</dt>
                        <dd className="font-semibold text-ink tabular-nums">
                          {h.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-medium text-ink tabular-nums hover:text-accent"
                    >
                      <Phone className="h-4 w-4 text-accent" />
                      <span>{contact.whatsappDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${contact.email}`}
                      className="flex items-center gap-2 text-muted hover:text-ink"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{contact.email}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[300px] flex-1 bg-surface">
                <iframe
                  title={`${siteConfig.brand.name} Indiranagar Studio Map`}
                  src={contact.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[300px] w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
