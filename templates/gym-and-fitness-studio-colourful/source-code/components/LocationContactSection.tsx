"use client";

import React, { useState } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function LocationContactSection() {
  const { contact, disciplines } = siteConfig;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(disciplines.items[0]?.name ?? "Strength Lab");
  const [slotPref, setSlotPref] = useState("Morning (06:00 – 09:30)");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim() || "Athlete";
    const cleanPhone = phone.trim() || "Not shared";
    const msg = `Hi PaceLab Athletic! My name is ${cleanName} (${cleanPhone}). I'd like to book the ₹499 3-day trial pass focusing on ${interest} during ${slotPref}.`;
    const url = buildWhatsAppUrl(msg);
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="location" className="border-b border-border bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-vermilion">
              {contact.sectionIndex} / STUDIO LOCATION & TRIAL PASS
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl">
              {contact.heading}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted lg:col-span-5">
            {contact.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Trial Pass Form */}
          <div className="border border-ink bg-card p-6 sm:p-8 lg:col-span-5">
            <div className="border-b border-border pb-4">
              <span className="bg-volt px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-voltInk">
                3-DAY INTRO PASS · ₹499
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                Book Your Floor Tour & First Lift
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="trial-name" className="block font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  Your Name
                </label>
                <input
                  id="trial-name"
                  type="text"
                  required
                  placeholder="Rohan Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="trial-phone" className="block font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  WhatsApp / Mobile (+91)
                </label>
                <input
                  id="trial-phone"
                  type="tel"
                  required
                  placeholder="+91 98450 00000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 w-full border border-border bg-surface px-3.5 py-2.5 font-mono text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="trial-system" className="block font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    Primary Focus
                  </label>
                  <select
                    id="trial-system"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="mt-1.5 w-full border border-border bg-surface px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    {disciplines.items.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="trial-slot" className="block font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    Preferred Window
                  </label>
                  <select
                    id="trial-slot"
                    value={slotPref}
                    onChange={(e) => setSlotPref(e.target.value)}
                    className="mt-1.5 w-full border border-border bg-surface px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    <option value="Morning (06:00 – 09:30)">Morning (06:00 – 09:30)</option>
                    <option value="Midday Open Floor (11:00 – 16:00)">Midday (11:00 – 16:00)</option>
                    <option value="Evening (18:00 – 21:00)">Evening (18:00 – 21:00)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 bg-vermilion px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-ink hover:text-canvas"
              >
                <span>Confirm via WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {submittedUrl && (
                <div className="flex items-start gap-2.5 border border-cobalt bg-cobalt/10 p-3 text-xs text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                  <div>
                    <p className="font-bold">WhatsApp message prepared.</p>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-vermilion"
                    >
                      Tap here if WhatsApp did not open automatically.
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right: Address Details + Google Maps Embed */}
          <div className="flex flex-col border border-border bg-card lg:col-span-7">
            <div className="grid grid-cols-1 divide-y divide-border border-b border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-vermilion">
                  <MapPin className="h-4 w-4" />
                  Studio Address
                </div>
                <p className="mt-3 font-display text-lg font-bold text-ink">
                  {contact.addressLine1}
                </p>
                <p className="text-sm text-muted">{contact.addressLine2}</p>
                <p className="mt-2 font-mono text-[11px] text-muted">{contact.landmark}</p>
                <a
                  href={contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-ink underline hover:text-vermilion"
                >
                  <span>Open Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
                  <Clock className="h-4 w-4" />
                  Floor Hours & Desk
                </div>
                <dl className="mt-3 space-y-1.5 text-sm">
                  {contact.hours.map((h) => (
                    <div key={h.label} className="flex justify-between gap-2">
                      <dt className="font-mono text-xs text-muted">{h.label}</dt>
                      <dd className="font-mono text-xs font-bold text-ink">{h.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 space-y-1.5 border-t border-border pt-3 font-mono text-xs">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-ink hover:text-vermilion"
                  >
                    <Phone className="h-3.5 w-3.5 text-vermilion" />
                    <span>{contact.whatsappDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2 text-muted hover:text-ink"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{contact.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Responsive Google Maps Embed */}
            <div className="relative min-h-[280px] flex-1 bg-surface">
              <iframe
                title={`${siteConfig.brand.name} Indiranagar Studio Map`}
                src={contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[280px] w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
