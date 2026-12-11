"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";

interface BookingSectionProps {
  selectedPackageId: string;
  selectedShootCategory: string;
}

export function BookingSection({
  selectedPackageId,
  selectedShootCategory,
}: BookingSectionProps) {
  const { bookingSection, packagesSection, contact } = siteConfig;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [packageId, setPackageId] = useState(
    selectedPackageId || packagesSection.tiers[1]?.id || ""
  );
  const [shootType, setShootType] = useState(bookingSection.shootTypes[0]);
  const [city, setCity] = useState(bookingSection.cities[0]);
  const [eventDate, setEventDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPackageId) {
      setPackageId(selectedPackageId);
    }
  }, [selectedPackageId]);

  useEffect(() => {
    if (!selectedShootCategory) return;
    const match = bookingSection.shootTypes.find((type) =>
      type.toLowerCase().includes(selectedShootCategory.toLowerCase().slice(0, 5))
    );
    if (match) setShootType(match);
  }, [selectedShootCategory, bookingSection.shootTypes]);

  const activePackage =
    packagesSection.tiers.find((t) => t.id === packageId) ?? packagesSection.tiers[0];

  const buildWhatsAppUrl = () => {
    const summary = [
      `Hello ${siteConfig.brand.name}!`,
      `Name: ${name || "Prospective Client"}`,
      `Package: ${activePackage.name} (${activePackage.priceInr})`,
      `Discipline: ${shootType}`,
      `City: ${city}`,
      eventDate ? `Preferred Date: ${eventDate}` : "",
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(summary)}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in your name, email address, and phone/WhatsApp number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section id="booking" className="border-b border-gallery-border py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 7 Columns: Booking Enquiry Form */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-amber">
              {bookingSection.indexLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-gallery-text sm:text-5xl">
              {bookingSection.heading}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gallery-muted sm:text-base">
              {bookingSection.subheading}
            </p>

            {submitted ? (
              <div
                role="status"
                className="gradient-prism-border mt-8 bg-gallery-surface p-6 sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-gallery-amber" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-gallery-text">
                      Commission Enquiry Prepared
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gallery-muted">
                      Thank you, <span className="text-gallery-text">{name}</span>. Your brief for{" "}
                      <span className="text-gallery-text">{activePackage.name}</span> in{" "}
                      <span className="text-gallery-text">{city}</span> is ready. Send it
                      directly on WhatsApp for an immediate studio reply, or submit another brief.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-gallery-indigo to-gallery-amber px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send Brief via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="border border-gallery-border bg-gallery-bg px-4 py-3 font-mono text-xs uppercase tracking-[0.15em] text-gallery-text"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 space-y-5 border border-gallery-border bg-gallery-surface p-6 sm:p-8"
              >
                {error && (
                  <p
                    role="alert"
                    className="border border-gallery-amber bg-gallery-amber/10 px-4 py-3 font-mono text-xs text-gallery-text"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-gallery-muted"
                    >
                      Full Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="mt-2 w-full border border-gallery-border bg-gallery-bg px-3.5 py-2.5 text-sm text-gallery-text placeholder:text-gallery-muted/60 focus:border-gallery-indigo focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="client-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-gallery-muted"
                    >
                      Email Address *
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@example.com"
                      className="mt-2 w-full border border-gallery-border bg-gallery-bg px-3.5 py-2.5 text-sm text-gallery-text placeholder:text-gallery-muted/60 focus:border-gallery-indigo focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-gallery-muted"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 00000"
                      className="mt-2 w-full border border-gallery-border bg-gallery-bg px-3.5 py-2.5 text-sm text-gallery-text placeholder:text-gallery-muted/60 focus:border-gallery-indigo focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="shoot-date"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-gallery-muted"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="shoot-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="mt-2 w-full border border-gallery-border bg-gallery-bg px-3.5 py-2.5 text-sm text-gallery-text focus:border-gallery-indigo focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="package-select"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-gallery-muted"
                    >
                      Package Tier
                    </label>
                    <select
                      id="package-select"
                      value={packageId}
                      onChange={(e) => setPackageId(e.target.value)}
                      className="mt-2 w-full border border-gallery-border bg-gallery-bg px-3 py-2.5 text-sm text-gallery-text focus:border-gallery-indigo focus:outline-none"
                    >
                      {packagesSection.tiers.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.name} ({tier.priceInr})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="discipline-select"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-gallery-muted"
                    >
                      Discipline
                    </label>
                    <select
                      id="discipline-select"
                      value={shootType}
                      onChange={(e) => setShootType(e.target.value)}
                      className="mt-2 w-full border border-gallery-border bg-gallery-bg px-3 py-2.5 text-sm text-gallery-text focus:border-gallery-indigo focus:outline-none"
                    >
                      {bookingSection.shootTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="city-select"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-gallery-muted"
                    >
                      Location City
                    </label>
                    <select
                      id="city-select"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="mt-2 w-full border border-gallery-border bg-gallery-bg px-3 py-2.5 text-sm text-gallery-text focus:border-gallery-indigo focus:outline-none"
                    >
                      {bookingSection.cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="project-notes"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-gallery-muted"
                  >
                    Venue, Schedule & Visual Notes
                  </label>
                  <textarea
                    id="project-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your venue, architectural setting, lighting mood, or multi-day itinerary..."
                    className="mt-2 w-full border border-gallery-border bg-gallery-bg px-3.5 py-2.5 text-sm text-gallery-text placeholder:text-gallery-muted/60 focus:border-gallery-indigo focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-gallery-indigo via-gallery-violet to-gallery-amber px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
                  >
                    Submit Commission Enquiry
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-gallery-border bg-gallery-bg px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-gallery-text transition-colors hover:border-gallery-indigo"
                  >
                    <MessageCircle className="h-4 w-4 text-gallery-amber" />
                    <span>Direct WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right 5 Columns: Studio Details & Google Maps Embed */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="border border-gallery-border bg-gallery-surface p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-indigo">
                STUDIO DARKROOM & CONSULTATIONS
              </p>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gallery-amber" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-gallery-muted">
                      ADDRESS
                    </dt>
                    <dd className="mt-0.5 text-gallery-text">{contact.studioAddress}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gallery-amber" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-gallery-muted">
                      STUDIO HOURS
                    </dt>
                    <dd className="mt-0.5 text-gallery-text">{contact.studioHours}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gallery-amber" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-gallery-muted">
                      EMAIL
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-gallery-text underline decoration-gallery-border underline-offset-4 hover:decoration-gallery-indigo"
                      >
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gallery-amber" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-gallery-muted">
                      STUDIO DESK
                    </dt>
                    <dd className="mt-0.5 font-mono text-gallery-text">
                      {contact.phoneDisplay}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Google Maps Embed */}
            <div className="gradient-prism-border overflow-hidden bg-gallery-surface p-2">
              <iframe
                title={`${siteConfig.brand.name} studio location map`}
                src={contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0 grayscale-[20%] contrast-[1.05]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
