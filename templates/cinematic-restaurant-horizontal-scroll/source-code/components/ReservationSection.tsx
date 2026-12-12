"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";
import { useToast } from "@/components/Toast";
import { Reveal } from "@/components/Reveal";

interface FormErrors {
  guestName?: string;
  phone?: string;
  date?: string;
}

export function ReservationSection() {
  const { contact, brand, packages } = siteConfig;
  const { showToast } = useToast();

  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [partySize, setPartySize] = useState(
    contact.guestOptions[0] ?? "2 Guests"
  );
  const [timeSlot, setTimeSlot] = useState(contact.timeSlots[2] ?? "7:00 PM");
  const [experience, setExperience] = useState(
    packages.items[1]?.name ?? packages.items[0]?.name ?? "Courtyard A La Carte"
  );
  const [dietary, setDietary] = useState(
    contact.dietaryOptions[0] ?? "No Preference"
  );
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setDate(today);

    const onSelectPkg = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail) {
        setExperience(custom.detail);
      }
    };

    window.addEventListener("ember:select-package", onSelectPkg);
    return () => window.removeEventListener("ember:select-package", onSelectPkg);
  }, []);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (guestName.trim().length < 2) {
      nextErrors.guestName = "Please enter your full name (at least 2 characters).";
    }
    const digitsOnly = phone.replace(/[^\d]/g, "");
    if (digitsOnly.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }
    if (!date) {
      nextErrors.date = "Please choose your reservation date.";
    }
    return nextErrors;
  };

  const bookingMessage = [
    contact.whatsappDefaultMessage,
    referenceCode ? `Ref: ${referenceCode}` : null,
    `Name: ${guestName.trim() || "Guest"}`,
    `Phone: ${phone.trim() || "Not provided"}`,
    `Date: ${date || "Upcoming"}`,
    `Time: ${timeSlot}`,
    `Party: ${partySize}`,
    `Experience: ${experience}`,
    `Dietary: ${dietary}`,
    notes.trim() ? `Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      showToast(
        "Check reservation details",
        "Please complete the highlighted fields before confirming.",
        "error"
      );
      return;
    }

    const code = `EMB-${Math.floor(1000 + Math.random() * 9000)}`;
    setReferenceCode(code);
    showToast(
      `Request ready (${code})`,
      `Your table request for ${partySize} at ${timeSlot} is prepared. Tap WhatsApp below to send instantly.`
    );
  };

  return (
    <section
      id="reserve"
      className="border-b border-line bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column: Validated Table Reservation Form */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-ink">
                {contact.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
                {contact.heading}
              </h2>
              <p className="mt-3 max-w-lg text-base text-muted sm:text-lg">
                {contact.subheading}
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 space-y-6 rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-8"
              >
                {/* Seating / Party Size */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    Party &amp; Seating
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {contact.guestOptions.map((option) => {
                      const active = partySize === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPartySize(option)}
                          className={`rounded-full border px-4 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ember sm:text-sm ${
                            active
                              ? "border-ember bg-ember text-ember-contrast"
                              : "border-line bg-card text-ink hover:border-ember"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    Time Slot (12:00 PM – 11:00 PM)
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {contact.timeSlots.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`rounded-full border px-4 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ember sm:text-sm ${
                            active
                              ? "border-ember bg-ember text-ember-contrast"
                              : "border-line bg-card text-ink hover:border-ember"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Experience & Dietary Selectors */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reserve-experience"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted"
                    >
                      Experience
                    </label>
                    <select
                      id="reserve-experience"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-base text-ink focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30"
                    >
                      {packages.items.map((pkg) => (
                        <option key={pkg.id} value={pkg.name}>
                          {pkg.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="reserve-dietary"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted"
                    >
                      Dietary Preference
                    </label>
                    <select
                      id="reserve-dietary"
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-base text-ink focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30"
                    >
                      {contact.dietaryOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guest Details */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reserve-guest-name"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted"
                    >
                      Full Name *
                    </label>
                    <input
                      id="reserve-guest-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (errors.guestName) {
                          setErrors((prev) => ({ ...prev, guestName: undefined }));
                        }
                      }}
                      placeholder="Arjun Narayanan"
                      className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30"
                    />
                    {errors.guestName && (
                      <p className="mt-1.5 text-sm font-medium text-ember-ink">
                        {errors.guestName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reserve-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="reserve-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="+91 98400 00000"
                      className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-sm font-medium text-ember-ink">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reserve-date"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted"
                    >
                      Date *
                    </label>
                    <div className="relative mt-2">
                      <input
                        id="reserve-date"
                        type="date"
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          if (errors.date) {
                            setErrors((prev) => ({ ...prev, date: undefined }));
                          }
                        }}
                        className="w-full rounded-xl border border-line bg-card px-4 py-3 text-base text-ink focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30"
                      />
                    </div>
                    {errors.date && (
                      <p className="mt-1.5 text-sm font-medium text-ember-ink">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reserve-email"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="reserve-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="guest@domain.in"
                      className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reserve-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted"
                  >
                    Occasion or Allergy Notes
                  </label>
                  <textarea
                    id="reserve-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Anniversary table, nut allergy, or high-chair request..."
                    className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    className="btn-ember inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold transition-all duration-300 hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Table Request</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(bookingMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card px-6 py-4 text-sm font-semibold text-ink transition hover:border-ember hover:text-ember-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                {referenceCode && (
                  <div className="rounded-2xl border border-ember/40 bg-card p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-ember"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="text-base font-semibold text-ink">
                          Booking Reference: {referenceCode}
                        </p>
                        <p className="text-sm text-muted">
                          {guestName} · {partySize} · {date} at {timeSlot} ({experience})
                        </p>
                        <a
                          href={buildWhatsAppUrl(bookingMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ember-ink underline underline-offset-4"
                        >
                          <span>Confirm on WhatsApp with Concierge</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Right Column: Coimbatore Hours, Address & Google Maps */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="grid gap-6 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-2 sm:p-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ember-ink">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{contact.timingsLabel}</span>
                  </div>
                  <p className="font-display text-3xl font-semibold text-ink">
                    12pm – 11pm
                  </p>
                  <p className="text-base text-muted">{contact.timingsValue}</p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ember-ink">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>{brand.city}</span>
                  </div>
                  <p className="text-base font-medium text-ink">
                    {contact.addressLine1}
                  </p>
                  <p className="text-sm text-muted">
                    {contact.addressLine2}, {contact.cityPin}
                  </p>
                  <div className="flex flex-col gap-1.5 pt-2">
                    <a
                      href={contact.phoneHref}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ember-ink hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{contact.phoneDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{contact.email}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-line bg-surface p-2">
                <iframe
                  title={`Google Map to ${brand.name}`}
                  src={contact.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[340px] w-full flex-1 rounded-2xl border-0 lg:min-h-[420px]"
                />
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm text-muted">
                    Complimentary valet outside Thomas Park Gate
                  </span>
                  <a
                    href={contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ember-ink hover:underline"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
