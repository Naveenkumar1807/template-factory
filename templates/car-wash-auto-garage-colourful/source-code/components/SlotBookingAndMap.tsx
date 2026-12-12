"use client";

import React, { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Truck,
} from "lucide-react";
import { siteConfig, type VehicleCategoryId } from "@/site.config";
import { Reveal } from "@/components/Reveal";
import { Toast, type ToastState } from "@/components/Toast";

interface SlotBookingAndMapProps {
  preselectedPackageId: string;
  preselectedVehicleId: VehicleCategoryId;
}

interface FormErrors {
  customerName?: string;
  phone?: string;
  dateValue?: string;
}

export function SlotBookingAndMap({
  preselectedPackageId,
  preselectedVehicleId,
}: SlotBookingAndMapProps) {
  const { booking, packages, priceList, contact } = siteConfig;

  const [vehicleId, setVehicleId] =
    useState<VehicleCategoryId>(preselectedVehicleId);
  const [packageId, setPackageId] = useState<string>(preselectedPackageId);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(
    booking.slots[0]?.id ?? "slot-0800"
  );
  const [dateValue, setDateValue] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split("T")[0] ?? "2026-12-12";
  });
  const [customerName, setCustomerName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [regNumber, setRegNumber] = useState<string>("");
  const [pickupNeeded, setPickupNeeded] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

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
  const estimatedPrice = activePackage.pricesByVehicle[vehicleId];

  const buildWhatsappHref = () => {
    const lines = [
      `Hi ${siteConfig.brand.name}! I'd like to book a bay slot:`,
      `• Package: ${activePackage.name} (₹${estimatedPrice.toLocaleString("en-IN")} incl. GST)`,
      `• Vehicle: ${activeVehicle.label}${
        regNumber.trim() ? ` (${regNumber.trim().toUpperCase()})` : ""
      }`,
      `• Date & Slot: ${dateValue} at ${activeSlot.time} (${activeSlot.bay})`,
      `• Pickup/Drop (5 km): ${pickupNeeded ? "Yes, requested" : "Self drive-in"}`,
      customerName.trim() ? `• Name: ${customerName.trim()}` : "",
      phone.trim() ? `• Mobile: ${phone.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
      lines
    )}`;
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = "Please enter your full name (at least 2 characters).";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    const normalizedTen =
      digitsOnly.startsWith("91") && digitsOnly.length === 12
        ? digitsOnly.slice(2)
        : digitsOnly;
    if (!/^[6-9]\d{9}$/.test(normalizedTen)) {
      nextErrors.phone =
        "Enter a valid 10-digit Indian mobile number (e.g. 98450 74210).";
    }
    if (!dateValue) {
      nextErrors.dateValue = "Select a preferred bay date.";
    }
    return nextErrors;
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateForm();
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setToast({
        id: Date.now(),
        type: "error",
        title: "Check booking details",
        message:
          validation.customerName ||
          validation.phone ||
          validation.dateValue ||
          "Please review the highlighted fields.",
      });
      return;
    }

    const randomCode = `KB-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(randomCode);
    setToast({
      id: Date.now(),
      type: "success",
      title: `Bay Pass ${randomCode} reserved`,
      message: `${activeSlot.time} at ${activeSlot.bay} for ${activeVehicle.shortLabel}. Send to WhatsApp or pay after inspection.`,
    });
  };

  return (
    <section
      id="booking"
      className="border-b border-line bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-coral">
              Slot Booking &amp; Workshop Map
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]">
              {booking.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {booking.subheading}
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12" delayMs={80}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left (7/12): Validated Bay Slot Booking Form */}
            <div className="rounded-3xl border border-line bg-card p-6 shadow-lg sm:p-8 lg:col-span-7">
              {confirmedRef ? (
                <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      Bay Pass Reserved · {confirmedRef}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
                      See you at {activeSlot.time}, {customerName.trim()}!
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      Show reference{" "}
                      <span className="font-semibold text-ink">
                        {confirmedRef}
                      </span>{" "}
                      at {activeSlot.bay}. Zero advance payment required — settle
                      via UPI, card, or cash after your walk-around inspection.
                    </p>

                    <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-line py-5 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-medium text-muted">
                          Package &amp; Estimate
                        </dt>
                        <dd className="mt-1 font-semibold text-ink tabular-nums">
                          {activePackage.name} · ₹
                          {estimatedPrice.toLocaleString("en-IN")}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-muted">
                          Vehicle &amp; Plate
                        </dt>
                        <dd className="mt-1 font-semibold text-ink">
                          {activeVehicle.label}
                          {regNumber.trim()
                            ? ` · ${regNumber.trim().toUpperCase()}`
                            : ""}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-muted">
                          Date &amp; Bay
                        </dt>
                        <dd className="mt-1 font-semibold text-ink tabular-nums">
                          {dateValue} · {activeSlot.time} ({activeSlot.bay})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-muted">
                          Logistics
                        </dt>
                        <dd className="mt-1 font-semibold text-ink">
                          {pickupNeeded
                            ? "5 km Doorstep Pickup Requested"
                            : "Self Drive-In"}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Pass to WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmedRef(null)}
                      className="rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface"
                    >
                      Book Another Vehicle
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleConfirm} noValidate className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                    <div>
                      <p className="font-display text-lg font-bold text-ink">
                        Bay Reservation Desk
                      </p>
                      <p className="text-xs text-muted">
                        {booking.pickupRadiusNote}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-xs text-muted">
                        Estimated total
                      </span>
                      <span className="font-display text-xl font-bold text-coral tabular-nums">
                        ₹{estimatedPrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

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
                        className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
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
                        className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
                      >
                        {packages.items.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name} (₹
                            {pkg.pricesByVehicle[vehicleId].toLocaleString(
                              "en-IN"
                            )}
                            )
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
                        aria-invalid={Boolean(errors.dateValue)}
                        aria-describedby={
                          errors.dateValue ? "booking-date-error" : undefined
                        }
                        value={dateValue}
                        onChange={(e) => {
                          setDateValue(e.target.value);
                          setErrors((prev) => ({
                            ...prev,
                            dateValue: undefined,
                          }));
                        }}
                        className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink tabular-nums focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
                      />
                      {errors.dateValue && (
                        <p
                          id="booking-date-error"
                          className="mt-1 text-xs font-medium text-coral"
                        >
                          {errors.dateValue}
                        </p>
                      )}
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
                        className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm uppercase text-ink placeholder:normal-case placeholder:text-muted focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <Clock className="h-3.5 w-3.5 text-coral" />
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
                            <span className="block text-sm font-semibold tabular-nums">
                              {slot.time}
                            </span>
                            <span
                              className={`mt-0.5 block text-xs ${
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
                        Your Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="e.g. Siddharth Rao"
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={
                          errors.customerName ? "booking-name-error" : undefined
                        }
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName) {
                            setErrors((prev) => ({
                              ...prev,
                              customerName: undefined,
                            }));
                          }
                        }}
                        className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
                      />
                      {errors.customerName && (
                        <p
                          id="booking-name-error"
                          className="mt-1 text-xs font-medium text-coral"
                        >
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold text-ink"
                      >
                        Mobile / WhatsApp *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        placeholder="+91 98450 74210"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "booking-phone-error" : undefined
                        }
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink tabular-nums placeholder:text-muted focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
                      />
                      {errors.phone && (
                        <p
                          id="booking-phone-error"
                          className="mt-1 text-xs font-medium text-coral"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-surface/70 px-4 py-3 text-sm font-medium text-ink">
                    <input
                      type="checkbox"
                      checked={pickupNeeded}
                      onChange={(e) => setPickupNeeded(e.target.checked)}
                      className="h-4 w-4 rounded accent-coral"
                    />
                    <span className="flex items-center gap-2">
                      <Truck className="h-4 w-4 text-coral" />
                      Request doorstep pickup &amp; drop (within 5 km radius)
                    </span>
                  </label>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="rounded-full bg-coral px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-coral/25 transition-all hover:-translate-y-0.5 hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
                    >
                      Confirm Bay Slot
                    </button>

                    <a
                      href={buildWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-coral hover:text-coral"
                    >
                      <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                      Send on WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* Right (5/12): Google Maps Embed + Workshop Address Card */}
            <div
              id="location"
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-card shadow-lg lg:col-span-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface/80 px-6 py-4">
                <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <MapPin className="h-4 w-4 text-coral" />
                  {booking.mapTitle}
                </span>
                <a
                  href={contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <Navigation className="h-3 w-3" />
                  Directions
                </a>
              </div>

              <div className="relative min-h-[280px] flex-1 bg-surface">
                <iframe
                  title={`${siteConfig.brand.name} Location Map`}
                  src={contact.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[280px] w-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-line p-6 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <p className="text-xs font-semibold text-muted">
                    Garage Address
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {contact.addressLine1}
                  </p>
                  <p className="text-xs text-muted">{contact.addressLine2}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted">
                    Hours &amp; Helpline
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink">
                    <Clock className="h-4 w-4 text-coral" />
                    {contact.hours}
                  </p>
                  <a
                    href={`tel:${contact.phoneDisplay.replace(/\s+/g, "")}`}
                    className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-coral tabular-nums hover:underline"
                  >
                    <Phone className="h-4 w-4" />
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </section>
  );
}
