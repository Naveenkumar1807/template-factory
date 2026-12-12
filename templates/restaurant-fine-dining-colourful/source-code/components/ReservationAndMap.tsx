"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { useToast } from "./Toast";
import type { ReservationPrefill } from "./PricingSection";
import Reveal from "./Reveal";

interface BookingConfirmation {
  refCode: string;
  guestName: string;
  phone: string;
  date: string;
  timeSlot: string;
  partySize: string;
  seatingZone: string;
  dietary: string;
  notes: string;
}

interface FormErrors {
  guestName?: string;
  phone?: string;
  date?: string;
}

interface ReservationAndMapProps {
  prefill?: ReservationPrefill | null;
}

export default function ReservationAndMap({ prefill }: ReservationAndMapProps) {
  const { reservation, contact, brand } = siteConfig;
  const { showToast } = useToast();

  const [todayMin, setTodayMin] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(reservation.timeSlots[3] ?? reservation.timeSlots[0]);
  const [partySize, setPartySize] = useState(reservation.partySizes[0]);
  const [seatingZone, setSeatingZone] = useState(reservation.seatingZones[0].label);
  const [dietary, setDietary] = useState(reservation.dietaryOptions[0]);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  useEffect(() => {
    const now = new Date();
    const todayStr = now.toISOString().split("T")[0];
    setTodayMin(todayStr);

    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (!prefill) return;
    setDietary(prefill.dietary);
    setSeatingZone(prefill.seatingZone);
    setPartySize(prefill.partySize);
    setNotes(prefill.notes);
    setConfirmation(null);
    showToast({
      variant: "info",
      title: "Experience Selected",
      description: `${prefill.notes} — complete your guest details below.`,
    });
  }, [prefill, showToast]);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (guestName.trim().length < 2) {
      nextErrors.guestName = "Please enter your full name (at least 2 characters).";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit mobile or WhatsApp number.";
    }
    if (!date) {
      nextErrors.date = "Please select your preferred dining date.";
    } else if (todayMin && date < todayMin) {
      nextErrors.date = "Please choose today or a future date.";
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const code = `ZC-${Math.floor(1000 + Math.random() * 9000)}`;
    const booking: BookingConfirmation = {
      refCode: code,
      guestName: guestName.trim(),
      phone: phone.trim(),
      date,
      timeSlot,
      partySize,
      seatingZone,
      dietary,
      notes: notes.trim(),
    };

    setConfirmation(booking);
    showToast({
      variant: "success",
      title: `Table Request Logged (${code})`,
      description: `${booking.date} at ${booking.timeSlot} for ${booking.partySize}.`,
    });
  };

  const buildWhatsAppLink = (booking: BookingConfirmation) => {
    const lines = [
      `Namaste ${brand.name}!`,
      `Table Reservation Request (${booking.refCode}):`,
      `• Name: ${booking.guestName}`,
      `• Phone: ${booking.phone}`,
      `• Date: ${booking.date}`,
      `• Seating Time: ${booking.timeSlot}`,
      `• Party Size: ${booking.partySize}`,
      `• Zone: ${booking.seatingZone}`,
      `• Dietary: ${booking.dietary}`,
      booking.notes ? `• Notes: ${booking.notes}` : "",
    ].filter(Boolean);

    return `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <section id="reserve" className="bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 grid grid-cols-1 gap-4 lg:mb-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {reservation.title}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-6">
              {reservation.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Validated Table Reservation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-card p-6 shadow-sm sm:p-8 lg:p-10">
              {confirmation ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3.5 border-b border-hairline pb-5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-veg"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-veg">
                        Reservation Request Logged · Ref {confirmation.refCode}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                        We look forward to hosting you, {confirmation.guestName}.
                      </h3>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 rounded-2xl bg-surface p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Date &amp; Time
                      </dt>
                      <dd className="mt-1 font-semibold tabular-nums text-ink">
                        {confirmation.date} · {confirmation.timeSlot}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Party &amp; Zone
                      </dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {confirmation.partySize} · {confirmation.seatingZone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Dietary Preference
                      </dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {confirmation.dietary}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Contact Phone
                      </dt>
                      <dd className="mt-1 font-semibold tabular-nums text-ink">
                        {confirmation.phone}
                      </dd>
                    </div>
                    {confirmation.notes && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Notes
                        </dt>
                        <dd className="mt-1 text-ink">{confirmation.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppLink(confirmation)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send Confirmation on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="inline-flex h-12 items-center justify-center rounded-full border border-hairline bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      Modify Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {/* Seating Zone Selector */}
                  <div>
                    <span className="mb-2.5 block text-sm font-semibold text-ink">
                      Dining Zone
                    </span>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {reservation.seatingZones.map((zone) => {
                        const selected = seatingZone === zone.label;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() => setSeatingZone(zone.label)}
                            className={`rounded-2xl border p-3.5 text-left transition-colors ${
                              selected
                                ? "border-accent bg-accent-soft"
                                : "border-hairline bg-canvas hover:border-accent/60"
                            }`}
                          >
                            <span className="block text-sm font-semibold text-ink">
                              {zone.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-muted">
                              {zone.note}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Date & Party Size */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink"
                      >
                        <CalendarDays className="h-4 w-4 text-accent" aria-hidden="true" />
                        <span>Preferred Date</span>
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        min={todayMin}
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                        }}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? "res-date-error" : undefined}
                        className="h-12 w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
                      />
                      {errors.date && (
                        <p id="res-date-error" role="alert" className="mt-1.5 text-xs font-medium text-accent">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-party"
                        className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink"
                      >
                        <Users className="h-4 w-4 text-accent" aria-hidden="true" />
                        <span>Party Size</span>
                      </label>
                      <select
                        id="res-party"
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        className="h-12 w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
                      >
                        {reservation.partySizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Seating Time */}
                  <div>
                    <span className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-ink">
                      <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>Seating Time</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {reservation.timeSlots.map((slot) => {
                        const active = timeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={`rounded-full border px-3.5 py-2 text-xs font-medium tabular-nums transition-colors sm:text-sm ${
                              active
                                ? "border-accent bg-accent text-white"
                                : "border-hairline bg-canvas text-ink hover:border-accent"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dietary Preference */}
                  <div>
                    <span className="mb-2.5 block text-sm font-semibold text-ink">
                      Menu Preference
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {reservation.dietaryOptions.map((opt) => {
                        const active = dietary === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setDietary(opt)}
                            className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                              active
                                ? "border-ink bg-ink text-canvas"
                                : "border-hairline bg-canvas text-ink hover:border-accent"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Guest Contact */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="mb-2 block text-sm font-semibold text-ink"
                      >
                        Guest Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        placeholder="e.g. Rohan Deshmukh"
                        value={guestName}
                        onChange={(e) => {
                          setGuestName(e.target.value);
                          if (errors.guestName) {
                            setErrors((prev) => ({ ...prev, guestName: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.guestName)}
                        aria-describedby={errors.guestName ? "res-name-error" : undefined}
                        className="h-12 w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                      />
                      {errors.guestName && (
                        <p id="res-name-error" role="alert" className="mt-1.5 text-xs font-medium text-accent">
                          {errors.guestName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="mb-2 block text-sm font-semibold text-ink"
                      >
                        Mobile / WhatsApp *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        placeholder="+91 98450 00000"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "res-phone-error" : undefined}
                        className="h-12 w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                      />
                      {errors.phone && (
                        <p id="res-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-accent">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="mb-2 block text-sm font-semibold text-ink"
                    >
                      Allergies, Occasion or Experience Note
                    </label>
                    <input
                      id="res-notes"
                      type="text"
                      placeholder="Anniversary dessert, nut allergy, baby chair..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="h-12 w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    Confirm Table Request
                  </button>

                  <p className="text-xs leading-relaxed text-muted">
                    {reservation.policyNote}
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Location, Hours & Google Maps Embed */}
          <div id="location" className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-3xl bg-card p-6 shadow-sm sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-ink">
                {contact.title}
              </h3>

              <address className="mt-4 space-y-1 not-italic text-base text-ink">
                <p className="font-semibold">{brand.name}</p>
                <p className="text-muted">{contact.addressLine1}</p>
                <p className="text-muted">{contact.addressLine2}</p>
                <p className="pt-2 text-sm font-medium text-accent">{contact.landmark}</p>
              </address>

              <div className="mt-6 space-y-2.5 border-y border-hairline py-4">
                {contact.hours.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex flex-col justify-between gap-1 text-sm sm:flex-row sm:items-center"
                  >
                    <span className="font-semibold text-ink">{entry.days}</span>
                    <span className="tabular-nums text-muted">{entry.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-3 text-sm">
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2.5 text-ink transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="tabular-nums">{contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2.5 text-ink transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </div>

              <div className="mt-6">
                <a
                  href={contact.maps.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="min-h-[280px] flex-1 overflow-hidden rounded-3xl border border-hairline bg-card shadow-sm">
              <iframe
                title={`${brand.name} location map — ${contact.addressLine1}`}
                src={contact.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[280px] w-full border-0 lg:min-h-[320px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
