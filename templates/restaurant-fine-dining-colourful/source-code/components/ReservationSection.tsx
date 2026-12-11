"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CalendarDays, CheckCircle2, Clock, MessageCircle, Users } from "lucide-react";
import { siteConfig } from "@/site.config";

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

export default function ReservationSection() {
  const { reservation, contact } = siteConfig;

  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(reservation.timeSlots[3] ?? reservation.timeSlots[0]);
  const [partySize, setPartySize] = useState(reservation.partySizes[0]);
  const [seatingZone, setSeatingZone] = useState(reservation.seatingZones[0].label);
  const [dietary, setDietary] = useState(reservation.dietaryOptions[0]);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  // Set default reservation date client-side to prevent SSR hydration mismatch
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow.toISOString().split("T")[0]);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!guestName.trim() || !phone.trim() || !date) {
      setErrorMessage("Please enter your name, phone number, and preferred date.");
      return;
    }

    setErrorMessage("");
    const code = `ZC-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      refCode: code,
      guestName: guestName.trim(),
      phone: phone.trim(),
      date,
      timeSlot,
      partySize,
      seatingZone,
      dietary,
      notes: notes.trim(),
    });
  };

  const buildWhatsAppLink = (booking: BookingConfirmation) => {
    const lines = [
      `Namaste ${siteConfig.brand.name}!`,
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
    <section id="reserve" className="border-b border-hairline bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Booking Guidance */}
          <div className="lg:col-span-5">
            <div className="mb-2 flex items-center gap-3">
              <span className="inline-block h-2 w-6 bg-jade" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {reservation.indexLabel}
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {reservation.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {reservation.subtitle}
            </p>

            <div className="mt-8 space-y-4 border-t border-hairline pt-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                Choose Your Dining Zone
              </h3>
              {reservation.seatingZones.map((zone) => {
                const selected = seatingZone === zone.label;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSeatingZone(zone.label)}
                    className={`flex w-full items-center justify-between border p-4 text-left transition-colors ${
                      selected
                        ? "border-terracotta bg-surface"
                        : "border-hairline bg-card hover:border-terracotta/60"
                    }`}
                  >
                    <div>
                      <span className="block font-display text-lg font-semibold text-ink">
                        {zone.label}
                      </span>
                      <span className="text-xs text-muted">{zone.note}</span>
                    </div>
                    <span
                      className={`h-3 w-3 rounded-full border ${
                        selected
                          ? "border-terracotta bg-terracotta"
                          : "border-hairline bg-transparent"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-muted">
              {reservation.policyNote}
            </p>
          </div>

          {/* Right Column: Interactive Reservation Form */}
          <div className="lg:col-span-7">
            <div className="border border-hairline bg-card p-6 sm:p-8">
              {confirmation ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3 border-b border-hairline pb-5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-jade"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-jade">
                        Reservation Request Logged · {confirmation.refCode}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                        We look forward to hosting you, {confirmation.guestName}.
                      </h3>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 bg-surface p-5 font-mono text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-muted">DATE & TIME</dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">
                        {confirmation.date} · {confirmation.timeSlot}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">PARTY & ZONE</dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">
                        {confirmation.partySize} · {confirmation.seatingZone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">DIETARY PREFERENCE</dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">
                        {confirmation.dietary}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">CONTACT PHONE</dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">
                        {confirmation.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppLink(confirmation)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 bg-jade px-5 text-sm font-semibold text-white transition-colors hover:opacity-90"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send Confirmation on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="inline-flex h-12 items-center justify-center border border-hairline px-5 text-sm font-semibold text-ink transition-colors hover:border-terracotta"
                    >
                      Modify Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted"
                      >
                        <CalendarDays className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>Preferred Date</span>
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="h-11 w-full border border-hairline bg-canvas px-3 text-sm text-ink focus:border-terracotta focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-party"
                        className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted"
                      >
                        <Users className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                        <span>Party Size</span>
                      </label>
                      <select
                        id="res-party"
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        className="h-11 w-full border border-hairline bg-canvas px-3 text-sm text-ink focus:border-terracotta focus:outline-none"
                      >
                        {reservation.partySizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <span className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
                      <Clock className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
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
                            className={`border px-3 py-2 font-mono text-xs transition-colors ${
                              active
                                ? "border-terracotta bg-terracotta font-semibold text-white"
                                : "border-hairline bg-canvas text-ink hover:border-terracotta"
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
                    <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted">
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
                            className={`border px-3 py-2 text-xs font-medium transition-colors ${
                              active
                                ? "border-cobalt bg-cobalt text-white"
                                : "border-hairline bg-canvas text-ink hover:border-cobalt"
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
                        className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted"
                      >
                        Guest Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        placeholder="e.g. Rohan Deshmukh"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="h-11 w-full border border-hairline bg-canvas px-3 text-sm text-ink placeholder:text-muted/60 focus:border-terracotta focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="res-phone"
                        className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted"
                      >
                        Mobile / WhatsApp *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        placeholder="+91 98450 00000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="h-11 w-full border border-hairline bg-canvas px-3 text-sm text-ink placeholder:text-muted/60 focus:border-terracotta focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted"
                    >
                      Allergies, Occasion or Seating Note (Optional)
                    </label>
                    <input
                      id="res-notes"
                      type="text"
                      placeholder="Anniversary dessert, nut allergy, baby chair..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="h-11 w-full border border-hairline bg-canvas px-3 text-sm text-ink placeholder:text-muted/60 focus:border-terracotta focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <p role="alert" className="text-sm font-medium text-terracotta">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center bg-terracotta px-6 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-kokum focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
                  >
                    Confirm Table Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
