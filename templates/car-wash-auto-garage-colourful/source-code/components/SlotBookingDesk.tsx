"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  Truck,
} from "lucide-react";
import { siteConfig, type VehicleCategoryId } from "@/site.config";

interface SlotBookingDeskProps {
  preselectedPackageId: string;
  preselectedVehicleId: VehicleCategoryId;
}

export function SlotBookingDesk({
  preselectedPackageId,
  preselectedVehicleId,
}: SlotBookingDeskProps) {
  const { booking, packages, priceList, contact } = siteConfig;

  const [vehicleId, setVehicleId] =
    useState<VehicleCategoryId>(preselectedVehicleId);
  const [packageId, setPackageId] = useState<string>(preselectedPackageId);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(
    booking.slots[0]?.id ?? "slot-0800"
  );
  const [dateValue, setDateValue] = useState<string>("2026-12-12");
  const [customerName, setCustomerName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [regNumber, setRegNumber] = useState<string>("");
  const [pickupNeeded, setPickupNeeded] = useState<boolean>(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    setPackageId(preselectedPackageId);
  }, [preselectedPackageId]);

  useEffect(() => {
    setVehicleId(preselectedVehicleId);
  }, [preselectedVehicleId]);

  const activePackage =
    packages.items.find((p) => p.id === packageId) ?? packages.items[0];
  const activeVehicle =
    priceList.categories.find((c) => c.id === vehicleId) ??
    priceList.categories[0];
  const activeSlot =
    booking.slots.find((s) => s.id === selectedSlotId) ?? booking.slots[0];

  const buildWhatsappHref = () => {
    const lines = [
      `Hi ${siteConfig.brand.name}! I'd like to reserve a bay slot:`,
      `• Package: ${activePackage.name} (starts ₹${activePackage.startingPriceInr.toLocaleString("en-IN")})`,
      `• Vehicle: ${activeVehicle.label}${
        regNumber ? ` (${regNumber.toUpperCase()})` : ""
      }`,
      `• Date & Slot: ${dateValue} at ${activeSlot.time} (${activeSlot.bay})`,
      `• Pickup/Drop (5km): ${pickupNeeded ? "Yes, requested" : "Self drive-in"}`,
      customerName ? `• Name: ${customerName}` : "",
      phone ? `• Mobile: ${phone}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
      lines
    )}`;
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `KB-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(randomCode);
  };

  return (
    <section
      id="booking"
      className="border-b border-line bg-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-card shadow-xl lg:grid-cols-12">
          {/* Left Workshop Bay Showcase */}
          <div className="flex flex-col justify-between bg-surface p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-line">
            <div>
              <p className="text-sm font-semibold text-cobalt">
                {booking.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
                {booking.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {booking.subheading}
              </p>

              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-cobalt/20 bg-cobalt/10 p-4 text-ink">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" />
                <p className="text-xs font-medium leading-relaxed">
                  {booking.pickupRadiusNote}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="overflow-hidden rounded-2xl border border-line">
                <Image
                  src={booking.bayImage.src}
                  alt={booking.bayImage.alt}
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                <span>{booking.bayImage.caption}</span>
                <a
                  href={`tel:${contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1 font-semibold text-coral hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Interactive Booking Form */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            {confirmedRef ? (
              <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Bay Pass Reserved · {confirmedRef}
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                    See you at {activeSlot.time}, {customerName || "Driver"}!
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Show this reference code at {activeSlot.bay}. Zero advance fee was charged — pay via UPI, card, or cash after your walk-around inspection.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-line py-5 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="font-medium text-muted">Package</dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">
                        {activePackage.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-muted">Vehicle &amp; Plate</dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">
                        {activeVehicle.label}
                        {regNumber ? ` · ${regNumber.toUpperCase()}` : ""}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-muted">Date &amp; Bay</dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">
                        {dateValue} · {activeSlot.time} ({activeSlot.bay})
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-muted">Logistics</dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">
                        {pickupNeeded
                          ? "5 km Doorstep Pickup Requested"
                          : "Self Drive-In"}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-xs font-semibold text-white shadow-sm hover:opacity-95"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Pass to WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmedRef(null)}
                    className="rounded-full border border-line bg-card px-5 py-3 text-xs font-semibold text-ink hover:bg-surface"
                  >
                    Book Another Vehicle
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-xs font-semibold text-ink"
                    >
                      Vehicle Segment
                    </label>
                    <select
                      id="booking-vehicle"
                      value={vehicleId}
                      onChange={(e) =>
                        setVehicleId(e.target.value as VehicleCategoryId)
                      }
                      className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                    >
                      {priceList.categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.label} ({cat.examples})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-package"
                      className="block text-xs font-semibold text-ink"
                    >
                      Service Package
                    </label>
                    <select
                      id="booking-package"
                      value={packageId}
                      onChange={(e) => setPackageId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                    >
                      {packages.items.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} (from ₹
                          {pkg.startingPriceInr.toLocaleString("en-IN")})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-1.5 text-xs font-semibold text-ink"
                    >
                      <Calendar className="h-3.5 w-3.5 text-coral" />
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      value={dateValue}
                      onChange={(e) => setDateValue(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-reg"
                      className="block text-xs font-semibold text-ink"
                    >
                      Registration Number (Optional)
                    </label>
                    <input
                      id="booking-reg"
                      type="text"
                      placeholder="e.g. KA 03 MJ 4821"
                      value={regNumber}
                      onChange={(e) => setRegNumber(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 font-mono text-sm uppercase text-ink placeholder:normal-case placeholder:text-muted focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                    />
                  </div>
                </div>

                <div>
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Clock className="h-3.5 w-3.5 text-cobalt" />
                    Choose Available Bay Window
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {booking.slots.map((slot) => {
                      const active = slot.id === selectedSlotId;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setSelectedSlotId(slot.id)}
                          className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                            active
                              ? "border-coral bg-coral text-white shadow-md shadow-coral/20"
                              : "border-line bg-canvas text-ink hover:border-coral/50"
                          }`}
                        >
                          <span className="block font-mono text-sm font-semibold">
                            {slot.time}
                          </span>
                          <span
                            className={`mt-0.5 block text-[11px] ${
                              active ? "text-white/85" : "text-muted"
                            }`}
                          >
                            {slot.bay} · {slot.spotsLeft} open
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-ink"
                    >
                      Your Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      placeholder="e.g. Siddharth Rao"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold text-ink"
                    >
                      Mobile / WhatsApp
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink placeholder:text-muted focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20"
                    />
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-surface/70 px-4 py-3 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={pickupNeeded}
                    onChange={(e) => setPickupNeeded(e.target.checked)}
                    className="h-4 w-4 rounded accent-coral"
                  />
                  <span>Request doorstep pickup &amp; drop (within 5 km radius)</span>
                </label>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="rounded-full bg-coral px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-coral/25 transition-all hover:-translate-y-0.5 hover:opacity-95"
                  >
                    Confirm Bay Slot
                  </button>

                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                  >
                    <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                    Send on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
