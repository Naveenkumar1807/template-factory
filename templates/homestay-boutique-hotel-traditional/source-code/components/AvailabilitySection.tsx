"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatInr } from "./whatsapp";

interface AvailabilitySectionProps {
  selectedRoomId: string;
  onChangeRoomId: (roomId: string) => void;
}

function getDefaultDates() {
  const start = new Date();
  start.setDate(start.getDate() + 14);
  const end = new Date(start);
  end.setDate(end.getDate() + 3);
  const fmt = (d: Date) => d.toISOString().split("T")[0];
  return { checkIn: fmt(start), checkOut: fmt(end) };
}

export function AvailabilitySection({
  selectedRoomId,
  onChangeRoomId,
}: AvailabilitySectionProps) {
  const { enquiry, rooms, contact } = siteConfig;

  const [checkIn, setCheckIn] = useState("2026-12-25");
  const [checkOut, setCheckOut] = useState("2026-12-28");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [mealPlanId, setMealPlanId] = useState(enquiry.mealPlans[0].id);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    const defaults = getDefaultDates();
    setCheckIn(defaults.checkIn);
    setCheckOut(defaults.checkOut);
  }, []);

  const selectedRoom = useMemo(
    () =>
      rooms.items.find((item) => item.id === selectedRoomId) ?? rooms.items[0],
    [rooms.items, selectedRoomId]
  );

  const selectedMealPlan = useMemo(
    () =>
      enquiry.mealPlans.find((plan) => plan.id === mealPlanId) ??
      enquiry.mealPlans[0],
    [enquiry.mealPlans, mealPlanId]
  );

  const nights = useMemo(() => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diff = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    return Number.isFinite(diff) && diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const nightlyCombined =
    selectedRoom.ratePerNightInr + selectedMealPlan.surchargePerNightInr;
  const subtotalInr = nightlyCombined * nights;
  const extendedStayDiscount = nights >= 4 ? Math.round(subtotalInr * 0.1) : 0;
  const estimatedTotalInr = subtotalInr - extendedStayDiscount;

  const whatsappText = useMemo(() => {
    return [
      `Namaste ${siteConfig.brand.name}! Availability enquiry:`,
      `• Room: ${selectedRoom.name} (${formatInr(selectedRoom.ratePerNightInr)}/night)`,
      `• Dates: ${checkIn} to ${checkOut} (${nights} ${nights === 1 ? "night" : "nights"})`,
      `• Guests: ${adults} Adults${children > 0 ? `, ${children} Children` : ""}`,
      `• Plan: ${selectedMealPlan.label}`,
      `• Est. Total (excl. GST): ${formatInr(estimatedTotalInr)}`,
      guestName ? `• Guest: ${guestName} (${guestPhone || "phone pending"})` : "",
      notes ? `• Note: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }, [
    selectedRoom,
    checkIn,
    checkOut,
    nights,
    adults,
    children,
    selectedMealPlan,
    estimatedTotalInr,
    guestName,
    guestPhone,
    notes,
  ]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const refCode = `AH-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(refCode);
  };

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="border-b border-hairline bg-surface/55"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 5 Columns: House Policies, Contact & Google Maps Embed */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
                {enquiry.sectionCode}
              </p>
              <h2
                id="enquiry-heading"
                className="mt-4 font-display text-3xl font-normal leading-tight text-ink sm:text-4xl"
              >
                {enquiry.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {enquiry.intro}
              </p>

              {/* House Policies Ledger */}
              <dl className="mt-8 divide-y divide-hairline border-y border-hairline">
                {enquiry.policies.map((policy) => (
                  <div
                    key={policy.label}
                    className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                  >
                    <dt className="text-muted">{policy.label}</dt>
                    <dd className="text-right font-medium text-ink">
                      {policy.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 border-l-2 border-brass pl-4 text-sm leading-relaxed text-muted">
                {enquiry.seasonalNote}
              </p>
            </div>

            {/* Direct Address & Google Maps Embed */}
            <div className="border border-hairline bg-card">
              <div className="space-y-3 border-b border-hairline p-5">
                <div className="flex items-start gap-3 text-sm text-ink">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-sindoor"
                    aria-hidden="true"
                  />
                  <div>
                    {contact.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 font-mono text-xs text-muted">
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 hover:text-ink"
                  >
                    <Phone className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                    {contact.phone}
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-ink"
                  >
                    <Mail className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="relative aspect-[16/10] w-full bg-surface">
                <iframe
                  title={`${siteConfig.brand.name} location on Google Maps`}
                  src={contact.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="flex items-center justify-between border-t border-hairline px-5 py-3 text-xs">
                <span className="font-mono text-muted">
                  {contact.checkInOut}
                </span>
                <a
                  href={contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-indigo hover:underline"
                >
                  Open Directions
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Interactive Availability Enquiry Form */}
          <div className="border border-hairline bg-card p-6 sm:p-10 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline pb-5">
              <div>
                <h3 className="font-display text-2xl font-normal text-ink">
                  Availability & Tariff Calculator
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Select your suite, dates, and meal preference below.
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-brass">
                Zero Booking Fee
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              {/* Suite selector */}
              <div>
                <label
                  htmlFor="room-select"
                  className="block font-mono text-xs uppercase tracking-[0.14em] text-muted"
                >
                  Preferred Chamber or Suite
                </label>
                <select
                  id="room-select"
                  value={selectedRoom.id}
                  onChange={(e) => {
                    onChangeRoomId(e.target.value);
                    setSubmittedRef(null);
                  }}
                  className="mt-2 w-full border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-indigo"
                >
                  {rooms.items.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} — {formatInr(room.ratePerNightInr)} / night (
                      {room.occupancy})
                    </option>
                  ))}
                </select>
              </div>

              {/* Check-in & Check-out */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="check-in"
                    className="block font-mono text-xs uppercase tracking-[0.14em] text-muted"
                  >
                    Check-in Date
                  </label>
                  <input
                    id="check-in"
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      setSubmittedRef(null);
                    }}
                    className="mt-2 w-full border border-hairline bg-canvas px-4 py-3 font-mono text-sm text-ink"
                  />
                </div>
                <div>
                  <label
                    htmlFor="check-out"
                    className="block font-mono text-xs uppercase tracking-[0.14em] text-muted"
                  >
                    Check-out Date
                  </label>
                  <input
                    id="check-out"
                    type="date"
                    required
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => {
                      setCheckOut(e.target.value);
                      setSubmittedRef(null);
                    }}
                    className="mt-2 w-full border border-hairline bg-canvas px-4 py-3 font-mono text-sm text-ink"
                  />
                </div>
              </div>

              {/* Guests */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="adults-select"
                    className="block font-mono text-xs uppercase tracking-[0.14em] text-muted"
                  >
                    Adults
                  </label>
                  <select
                    id="adults-select"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="mt-2 w-full border border-hairline bg-canvas px-4 py-3 text-sm text-ink"
                  >
                    {[1, 2, 3, 4].map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? "Adult" : "Adults"}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="children-select"
                    className="block font-mono text-xs uppercase tracking-[0.14em] text-muted"
                  >
                    Children (Under 12)
                  </label>
                  <select
                    id="children-select"
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="mt-2 w-full border border-hairline bg-canvas px-4 py-3 text-sm text-ink"
                  >
                    {[0, 1, 2].map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? "Child" : "Children"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Meal Plan */}
              <fieldset>
                <legend className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  Dining Preference
                </legend>
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {enquiry.mealPlans.map((plan) => {
                    const checked = plan.id === mealPlanId;
                    return (
                      <label
                        key={plan.id}
                        className={`cursor-pointer border p-4 transition-colors ${
                          checked
                            ? "border-indigo bg-surface/75"
                            : "border-hairline bg-canvas hover:border-brass"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="radio"
                            name="mealPlan"
                            value={plan.id}
                            checked={checked}
                            onChange={() => setMealPlanId(plan.id)}
                            className="mt-1 accent-indigo"
                          />
                          <div>
                            <span className="block text-sm font-semibold text-ink">
                              {plan.label}
                            </span>
                            <span className="mt-1 block text-xs text-muted">
                              {plan.note}
                            </span>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Guest Contact */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block font-mono text-xs uppercase tracking-[0.14em] text-muted"
                  >
                    Your Full Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    placeholder="e.g. Ananya Deshmukh"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="mt-2 w-full border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60"
                  />
                </div>
                <div>
                  <label
                    htmlFor="guest-phone"
                    className="block font-mono text-xs uppercase tracking-[0.14em] text-muted"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="mt-2 w-full border border-hairline bg-canvas px-4 py-3 font-mono text-sm text-ink placeholder:text-muted/60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="guest-notes"
                  className="block font-mono text-xs uppercase tracking-[0.14em] text-muted"
                >
                  Arrival Time or Special Requests (Optional)
                </label>
                <textarea
                  id="guest-notes"
                  rows={2}
                  placeholder="Airport transfer, ground-floor preference, Jain meals, or anniversary setup..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-2 w-full border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60"
                />
              </div>

              {/* Live Tariff Estimate Box */}
              <div className="border border-hairline bg-surface/70 p-5">
                <div className="flex items-baseline justify-between text-sm text-muted">
                  <span>
                    {selectedRoom.name} ({nights}{" "}
                    {nights === 1 ? "night" : "nights"})
                  </span>
                  <span className="font-mono tabular-nums text-ink">
                    {formatInr(nightlyCombined * nights)}
                  </span>
                </div>
                {extendedStayDiscount > 0 && (
                  <div className="mt-2 flex items-baseline justify-between text-sm text-indigo">
                    <span>4+ Night Direct Stay Privilege (10% off)</span>
                    <span className="font-mono tabular-nums">
                      -{formatInr(extendedStayDiscount)}
                    </span>
                  </div>
                )}
                <div className="mt-3 flex items-baseline justify-between border-t border-hairline pt-3">
                  <span className="font-display text-lg text-ink">
                    Estimated Stay Total (excl. GST)
                  </span>
                  <span className="font-mono text-xl font-medium tabular-nums text-ink">
                    {formatInr(estimatedTotalInr)}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center bg-indigo px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-sindoor"
                >
                  {enquiry.submitLabel}
                </button>
                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-brass bg-surface px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:border-indigo hover:text-indigo"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {enquiry.whatsappDispatchLabel}
                </a>
              </div>

              {submittedRef && (
                <div
                  role="status"
                  className="border border-indigo/50 bg-surface p-5 text-sm text-ink"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-indigo"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">
                        Enquiry Reference {submittedRef} prepared for{" "}
                        {guestName || "your stay"}.
                      </p>
                      <p className="mt-1 text-muted">
                        Click{" "}
                        <a
                          href={buildWhatsAppUrl(whatsappText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-indigo underline"
                        >
                          Send Enquiry on WhatsApp
                        </a>{" "}
                        to dispatch your dates ({checkIn} – {checkOut}) directly
                        to our Udaipur host desk for instant confirmation.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
