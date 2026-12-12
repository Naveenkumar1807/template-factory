"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";
import { Reveal } from "./Reveal";
import { useToast } from "./Toast";

interface EnquiryAndMapProps {
  prefilledCircuit: string;
  prefilledTier: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export function EnquiryAndMap({
  prefilledCircuit,
  prefilledTier,
}: EnquiryAndMapProps) {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [circuit, setCircuit] = useState<string>(
    siteConfig.circuitsSection.items[0].title,
  );
  const [tier, setTier] = useState<string>(
    siteConfig.pricingSection.tiers[1].name,
  );
  const [month, setMonth] = useState<string>(siteConfig.enquirySection.months[0]);
  const [groupSize, setGroupSize] = useState<string>(
    siteConfig.enquirySection.groupSizes[0],
  );
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledCircuit) setCircuit(prefilledCircuit);
  }, [prefilledCircuit]);

  useEffect(() => {
    if (prefilledTier) setTier(prefilledTier);
  }, [prefilledTier]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const digits = phone.replace(/[^0-9]/g, "");
    if (digits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone or WhatsApp number.";
    }
    return nextErrors;
  };

  const buildBriefText = () =>
    [
      `Namaste Vihaan Voyages! Route brief from ${name.trim() || "Traveller"}:`,
      `• Circuit: ${circuit}`,
      `• Tier: ${tier}`,
      `• Preferred Month: ${month}`,
      `• Party Size: ${groupSize}`,
      `• Contact: ${phone.trim() || "—"} | ${email.trim() || "—"}`,
      notes.trim() ? `• Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    showToast(
      `Route brief recorded for ${circuit}. You can also forward it on WhatsApp.`,
    );
  };

  return (
    <section
      id="enquire"
      className="py-24 lg:py-32"
      aria-labelledby="enquire-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="enquire-heading"
              className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
            >
              {siteConfig.enquirySection.heading}
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              {siteConfig.enquirySection.subline}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-medium text-ink"
                  >
                    Full Name
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Nair"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-base text-ink placeholder:text-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-medium text-ink"
                  >
                    WhatsApp / Phone
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98470 00142"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-2 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-base text-ink placeholder:text-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-email"
                    className="block text-sm font-medium text-ink"
                  >
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@example.in"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-base text-ink placeholder:text-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-circuit"
                    className="block text-sm font-medium text-ink"
                  >
                    Preferred Circuit
                  </label>
                  <select
                    id="enquiry-circuit"
                    value={circuit}
                    onChange={(e) => setCircuit(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-base text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {siteConfig.circuitsSection.items.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                    <option value="Custom Multi-Region India">
                      Custom Multi-Region India
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-tier"
                    className="block text-sm font-medium text-ink"
                  >
                    Planning Tier
                  </label>
                  <select
                    id="enquiry-tier"
                    value={tier}
                    onChange={(e) => setTier(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-base text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {siteConfig.pricingSection.tiers.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-month"
                    className="block text-sm font-medium text-ink"
                  >
                    Preferred Month
                  </label>
                  <select
                    id="enquiry-month"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-base text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {siteConfig.enquirySection.months.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-group"
                    className="block text-sm font-medium text-ink"
                  >
                    Traveller Party
                  </label>
                  <select
                    id="enquiry-group"
                    value={groupSize}
                    onChange={(e) => setGroupSize(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-base text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {siteConfig.enquirySection.groupSizes.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-sm font-medium text-ink"
                  >
                    Pacing Notes & Interests (optional)
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Prefer heritage courtyards, slow mornings, vegetarian cuisine, or extra acclimatisation days..."
                    className="mt-2 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-base text-ink placeholder:text-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-medium text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Route Brief</span>
                </button>

                <a
                  href={buildWhatsAppUrl(buildBriefText())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-base font-medium text-ink transition-colors hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-2xl bg-accent-soft p-4 text-sm text-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold">
                      Brief prepared for {circuit} ({tier})
                    </p>
                    <p className="mt-1 text-muted">
                      Thank you, {name}. Our Fort Kochi trip architect responds
                      within 24 hours, or click &ldquo;Send via WhatsApp&rdquo;
                      to open this exact brief directly in WhatsApp.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="p-6 sm:p-8">
                <p className="text-sm font-medium text-accent">
                  Visit or Call the Studio
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                  {siteConfig.enquirySection.studioLocation.title}
                </h3>
                <p className="mt-3 flex items-start gap-2.5 text-base text-muted">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.enquirySection.studioLocation.address}</span>
                </p>
                <p className="mt-2 text-sm text-muted">
                  {siteConfig.enquirySection.studioLocation.hours}
                </p>

                <a
                  href={siteConfig.enquirySection.studioLocation.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="relative h-72 w-full border-t border-border bg-surface lg:h-80">
                <iframe
                  title="Vihaan Voyages Fort Kochi Studio Map"
                  src={siteConfig.enquirySection.studioLocation.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
