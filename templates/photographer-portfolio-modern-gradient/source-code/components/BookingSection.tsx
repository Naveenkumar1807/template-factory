"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";
import { useToast } from "@/components/ToastProvider";

interface BookingSectionProps {
  selectedPackageId: string;
  selectedShootCategory: string;
}

export function BookingSection({
  selectedPackageId,
  selectedShootCategory,
}: BookingSectionProps) {
  const { bookingSection, packagesSection, contact } = siteConfig;
  const { showToast } = useToast();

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
      type
        .toLowerCase()
        .includes(selectedShootCategory.toLowerCase().slice(0, 5))
    );
    if (match) setShootType(match);
  }, [selectedShootCategory, bookingSection.shootTypes]);

  const activePackage =
    packagesSection.tiers.find((t) => t.id === packageId) ??
    packagesSection.tiers[0];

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

    return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
      summary
    )}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!name.trim() || !trimmedEmail || !trimmedPhone) {
      setError(
        "Please enter your full name, email address, and phone or WhatsApp number."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubmitted(true);
    showToast(
      "Commission enquiry prepared",
      `Your brief for ${activePackage.name} in ${city} is ready to send.`
    );
  };

  return (
    <section id="booking" className="py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Final CTA Band */}
        <Reveal>
          <div className="indigo-ring-card mb-14 rounded-[2rem] bg-gallery-surface/85 p-8 sm:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold tracking-tight text-gallery-text sm:text-5xl">
                  {bookingSection.ctaBandTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-gallery-muted sm:text-lg">
                  {bookingSection.ctaBandSubtitle}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="indigo-btn inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] shadow-lg transition hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message Studio Directly</span>
              </a>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 7 Columns: Commission Booking Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="font-display text-2xl font-bold tracking-tight text-gallery-text sm:text-4xl">
                {bookingSection.heading}
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-gallery-muted">
                {bookingSection.subheading}
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="indigo-ring-card mt-8 rounded-3xl bg-gallery-elevated p-7 sm:p-9"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-gallery-indigo"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-xl font-bold text-gallery-text">
                        Commission Enquiry Prepared
                      </h4>
                      <p className="mt-2 text-base leading-relaxed text-gallery-muted">
                        Thank you,{" "}
                        <span className="font-semibold text-gallery-text">
                          {name}
                        </span>
                        . Your brief for{" "}
                        <span className="font-semibold text-gallery-text">
                          {activePackage.name}
                        </span>{" "}
                        in{" "}
                        <span className="font-semibold text-gallery-text">
                          {city}
                        </span>{" "}
                        is ready. Send it on WhatsApp for an immediate studio
                        reply, or refine your details.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <a
                          href={buildWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="indigo-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]"
                        >
                          <MessageCircle
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          <span>Send Brief via WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="rounded-full border border-gallery-border bg-gallery-surface px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-gallery-text transition hover:border-gallery-indigo"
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
                  className="mt-8 space-y-5 rounded-3xl border border-gallery-border bg-gallery-surface/65 p-6 sm:p-8"
                >
                  {error && (
                    <p
                      role="alert"
                      className="rounded-2xl border border-gallery-indigo/60 bg-gallery-indigo/10 px-4 py-3 text-sm font-medium text-gallery-text"
                    >
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="client-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted"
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
                        className="mt-2 w-full rounded-xl border border-gallery-border bg-gallery-bg px-4 py-3 text-base text-gallery-text placeholder:text-gallery-muted/60 focus:border-gallery-indigo focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="client-email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted"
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
                        className="mt-2 w-full rounded-xl border border-gallery-border bg-gallery-bg px-4 py-3 text-base text-gallery-text placeholder:text-gallery-muted/60 focus:border-gallery-indigo focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="client-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted"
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
                        className="mt-2 w-full rounded-xl border border-gallery-border bg-gallery-bg px-4 py-3 text-base text-gallery-text placeholder:text-gallery-muted/60 focus:border-gallery-indigo focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="shoot-date"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="shoot-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gallery-border bg-gallery-bg px-4 py-3 text-base text-gallery-text focus:border-gallery-indigo focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="package-select"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted"
                      >
                        Package Tier
                      </label>
                      <select
                        id="package-select"
                        value={packageId}
                        onChange={(e) => setPackageId(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gallery-border bg-gallery-bg px-3.5 py-3 text-sm text-gallery-text focus:border-gallery-indigo focus:outline-none"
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
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted"
                      >
                        Discipline
                      </label>
                      <select
                        id="discipline-select"
                        value={shootType}
                        onChange={(e) => setShootType(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gallery-border bg-gallery-bg px-3.5 py-3 text-sm text-gallery-text focus:border-gallery-indigo focus:outline-none"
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
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted"
                      >
                        Location City
                      </label>
                      <select
                        id="city-select"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gallery-border bg-gallery-bg px-3.5 py-3 text-sm text-gallery-text focus:border-gallery-indigo focus:outline-none"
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
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted"
                    >
                      Venue, Schedule & Visual Notes
                    </label>
                    <textarea
                      id="project-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your venue, architectural setting, lighting mood, or multi-day itinerary..."
                      className="mt-2 w-full rounded-xl border border-gallery-border bg-gallery-bg px-4 py-3 text-base text-gallery-text placeholder:text-gallery-muted/60 focus:border-gallery-indigo focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="indigo-btn rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] shadow-md transition hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
                    >
                      Submit Commission Enquiry
                    </button>

                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-gallery-border bg-gallery-elevated px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-gallery-text transition hover:border-gallery-indigo"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-gallery-indigo"
                        aria-hidden="true"
                      />
                      <span>Direct WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </Reveal>
          </div>

          {/* Right 5 Columns: Mumbai Studio Details & Google Maps Embed */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <Reveal delayMs={80}>
              <div className="rounded-3xl border border-gallery-border bg-gallery-surface/65 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gallery-indigo">
                  Mumbai Studio & Consultations
                </p>

                <dl className="mt-6 space-y-5 text-base">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-gallery-indigo"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted">
                        Studio Address
                      </dt>
                      <dd className="mt-1 text-gallery-text">
                        {contact.studioAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="mt-1 h-4 w-4 shrink-0 text-gallery-indigo"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted">
                        Consultation Hours
                      </dt>
                      <dd className="mt-1 text-gallery-text">
                        {contact.studioHours}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail
                      className="mt-1 h-4 w-4 shrink-0 text-gallery-indigo"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted">
                        Email
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-gallery-text underline decoration-gallery-border underline-offset-4 hover:decoration-gallery-indigo"
                        >
                          {contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-1 h-4 w-4 shrink-0 text-gallery-indigo"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-gallery-muted">
                        Studio Desk
                      </dt>
                      <dd className="mt-1 font-medium text-gallery-text">
                        {contact.phoneDisplay}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="overflow-hidden rounded-3xl border border-gallery-border bg-gallery-surface p-2">
                <iframe
                  title={`${siteConfig.brand.name} Mumbai studio map`}
                  src={contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full rounded-2xl border-0"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
