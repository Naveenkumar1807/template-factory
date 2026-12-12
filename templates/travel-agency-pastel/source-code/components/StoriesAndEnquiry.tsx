"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, getPastelToneClasses } from "@/lib/format";

interface StoriesAndEnquiryProps {
  prefilledDestination: string;
}

interface EnquiryFormState {
  name: string;
  email: string;
  phone: string;
  destination: string;
  month: string;
  travellers: number;
  budget: string;
  mood: string;
  notes: string;
}

export function StoriesAndEnquiry({ prefilledDestination }: StoriesAndEnquiryProps) {
  const destinationOptions = [
    ...siteConfig.destinations.map((d) => d.name),
    "Custom Multi-Region Route",
  ];

  const [form, setForm] = useState<EnquiryFormState>({
    name: "",
    email: "",
    phone: "",
    destination: prefilledDestination || destinationOptions[0],
    month: siteConfig.enquirySection.monthOptions[1],
    travellers: 2,
    budget: siteConfig.enquirySection.budgetOptions[1],
    mood: siteConfig.enquirySection.moodOptions[0],
    notes: "",
  });

  const [errorMsg, setErrorMsg] = useState<string>("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledDestination) {
      setForm((prev) => ({ ...prev, destination: prefilledDestination }));
      setSubmittedRef(null);
    }
  }, [prefilledDestination]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setErrorMsg("Please fill in your name, email address, and WhatsApp/phone number.");
      return;
    }
    setErrorMsg("");
    const refCode = `NT-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(refCode);
  };

  const whatsappSummaryUrl = buildWhatsAppUrl(
    `Hi ${siteConfig.brand.name}! Enquiry Ref ${submittedRef ?? "NEW"} — Name: ${
      form.name || "Traveller"
    }, Destination: ${form.destination}, Travellers: ${form.travellers}, Window: ${
      form.month
    }, Budget: ${form.budget}, Style: ${form.mood}.${form.notes ? ` Notes: ${form.notes}` : ""}`
  );

  return (
    <>
      {/* Traveller Postcards */}
      <section
        id="stories"
        aria-labelledby="stories-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {siteConfig.storiesSection.kicker}
          </p>
          <h2
            id="stories-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {siteConfig.storiesSection.title}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {siteConfig.storiesSection.stories.map((story) => {
            const toneCls = getPastelToneClasses(story.tone);
            return (
              <figure
                key={story.id}
                className="bento-card flex flex-col justify-between bg-card p-6"
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${toneCls.pill}`}
                  >
                    {story.tripTaken}
                  </span>
                  <blockquote className="mt-4 font-display text-lg leading-relaxed text-ink">
                    “{story.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
                  <div>
                    <span className="block font-semibold text-ink">{story.author}</span>
                    <span className="text-muted">{story.city}</span>
                  </div>
                  <span className="font-mono text-[11px] text-muted">{story.month}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* Enquiry Form + Pune Studio & Google Maps */}
      <section
        id="enquire"
        aria-labelledby="enquire-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Enquiry Form (7 cols) */}
          <div className="bento-card bg-card p-6 sm:p-8 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {siteConfig.enquirySection.kicker}
            </p>
            <h2
              id="enquire-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink"
            >
              {siteConfig.enquirySection.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {siteConfig.enquirySection.subtitle}
            </p>

            {submittedRef ? (
              <div
                role="status"
                className="mt-6 rounded-3xl border border-border bg-pastel-mint p-6 text-pastel-mint-ink"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider">
                      Brief Logged · Ref {submittedRef}
                    </p>
                    <h3 className="font-display text-xl font-semibold">
                      Dhanyavaad, {form.name}! Your trip note is ready.
                    </h3>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-card/75 p-4 text-xs text-ink sm:grid-cols-3">
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-muted">Destination</dt>
                    <dd className="mt-0.5 font-medium">{form.destination}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-muted">Window</dt>
                    <dd className="mt-0.5 font-medium">{form.month}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-muted">Party & Budget</dt>
                    <dd className="mt-0.5 font-medium">
                      {form.travellers} Pax · {form.budget}
                    </dd>
                  </div>
                </dl>

                <p className="mt-3 text-xs opacity-90">
                  Tip: Click below to send this pre-filled brief directly to our Pune desk on
                  WhatsApp for the fastest response.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-accent-ink hover:opacity-90"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send Brief on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="rounded-full border border-current/25 bg-card/60 px-4 py-2.5 text-xs font-medium text-ink hover:bg-card"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-accent bg-accent-soft px-4 py-3 text-xs font-medium text-ink"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enq-name" className="block text-xs font-medium text-ink">
                      Your Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      placeholder="e.g. Kavya Nair"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="mt-1.5 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-email" className="block text-xs font-medium text-ink">
                      Email Address *
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      required
                      placeholder="kavya@example.in"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1.5 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enq-phone" className="block text-xs font-medium text-ink">
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      placeholder="+91 98220 00000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1.5 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-dest" className="block text-xs font-medium text-ink">
                      Destination or Circuit
                    </label>
                    <select
                      id="enq-dest"
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                      className="mt-1.5 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                    >
                      {!destinationOptions.includes(form.destination) && (
                        <option value={form.destination}>{form.destination}</option>
                      )}
                      {destinationOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="enq-month" className="block text-xs font-medium text-ink">
                      Preferred Window
                    </label>
                    <select
                      id="enq-month"
                      value={form.month}
                      onChange={(e) => setForm({ ...form, month: e.target.value })}
                      className="mt-1.5 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                    >
                      {siteConfig.enquirySection.monthOptions.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enq-pax" className="block text-xs font-medium text-ink">
                      Travellers
                    </label>
                    <div className="mt-1.5 flex items-center justify-between rounded-2xl border border-border bg-bg px-3 py-2">
                      <button
                        type="button"
                        aria-label="Decrease travellers"
                        onClick={() =>
                          setForm((f) => ({ ...f, travellers: Math.max(1, f.travellers - 1) }))
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-card text-ink hover:bg-surface"
                      >
                        -
                      </button>
                      <span id="enq-pax" className="font-mono text-sm font-semibold text-ink">
                        {form.travellers} Pax
                      </span>
                      <button
                        type="button"
                        aria-label="Increase travellers"
                        onClick={() =>
                          setForm((f) => ({ ...f, travellers: Math.min(20, f.travellers + 1) }))
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-card text-ink hover:bg-surface"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enq-budget" className="block text-xs font-medium text-ink">
                      Budget / Person
                    </label>
                    <select
                      id="enq-budget"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="mt-1.5 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                    >
                      {siteConfig.enquirySection.budgetOptions.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Trip Mood Selector */}
                <div>
                  <span className="block text-xs font-medium text-ink">Trip Mood</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {siteConfig.enquirySection.moodOptions.map((mood) => {
                      const active = form.mood === mood;
                      return (
                        <button
                          key={mood}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setForm({ ...form, mood })}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            active
                              ? "border-accent bg-accent text-accent-ink"
                              : "border-border bg-bg text-ink hover:bg-surface"
                          }`}
                        >
                          {mood}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-notes" className="block text-xs font-medium text-ink">
                    Special Notes (dietary, pace, flights, kids/seniors)
                  </label>
                  <textarea
                    id="enq-notes"
                    rows={3}
                    placeholder="Tell us if you prefer train travel, heritage homestays, or slow mornings..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="mt-1.5 w-full rounded-2xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Request Custom Itinerary</span>
                  </button>
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
                  >
                    <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Pune Studio & Google Maps Card (5 cols) */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="bento-card bg-pastel-lavender p-6 text-pastel-lavender-ink">
              <span className="font-mono text-[11px] uppercase tracking-widest opacity-80">
                PUNE TRIP STUDIO
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold">
                Drop by for paper maps & filter coffee
              </h3>
              <p className="mt-2 text-xs leading-relaxed opacity-90">
                {siteConfig.contact.mapCaption}
              </p>

              <ul className="mt-5 space-y-2.5 text-xs">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contact.hours}</span>
                </li>
              </ul>
            </div>

            {/* Google Maps Embed */}
            <div className="bento-card flex flex-1 flex-col overflow-hidden bg-card">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Google Maps · Koregaon Park
                </span>
                <a
                  href={siteConfig.contact.mapDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="relative min-h-[260px] flex-1 bg-surface">
                <iframe
                  title={`${siteConfig.brand.name} Pune Studio Location on Google Maps`}
                  src={siteConfig.contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[260px] w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
