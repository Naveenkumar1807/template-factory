"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";
import { buildWhatsAppUrl } from "./WhatsAppModal";

interface ShowroomBookingAndMapProps {
  prefilledSelection: string;
  onShowToast: (title: string, description?: string) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
}

export function ShowroomBookingAndMap({
  prefilledSelection,
  onShowToast,
}: ShowroomBookingAndMapProps) {
  const { showroom, contact, brand, booking } = siteConfig;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [format, setFormat] = useState(booking.formats[0]);
  const [interest, setInterest] = useState(prefilledSelection);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledSelection) {
      setInterest(prefilledSelection);
      setSubmittedSummary(null);
    }
  }, [prefilledSelection]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      next.phone = "Please enter a valid 10-digit WhatsApp or phone number.";
    }
    if (!preferredDate) {
      next.date = "Please choose a preferred viewing date.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const summary = [
      `Namaste ${brand.name}, I would like to book a ${format}.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      city.trim() ? `City: ${city.trim()}` : null,
      `Preferred Date: ${preferredDate}`,
      interest.trim() ? `Selected Tier / Collection: ${interest.trim()}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join(" · ");

    setSubmittedSummary(summary);
    onShowToast(
      booking.successTitle,
      `${booking.successDescription} (${format} on ${preferredDate})`
    );
  };

  return (
    <section
      id="showroom"
      className="border-b border-hairline bg-obsidian py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3 pb-12">
            <p className="text-sm font-semibold text-brass">
              {showroom.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              {showroom.title}
            </h2>
            <p className="text-base leading-relaxed text-ash sm:text-lg">
              {showroom.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 columns: Validated Private Salon Viewing Form */}
          <Reveal delayMs={40} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-hairline bg-onyx p-6 sm:p-8 lg:p-10">
              <div>
                <h3 className="font-display text-2xl text-ivory sm:text-3xl">
                  Request a Private Viewing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ash sm:text-base">
                  Reserve a private chamber in Kala Ghoda or an HD video trial
                  with our senior gemologists.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  <div>
                    <span className="mb-2 block text-sm font-medium text-ash">
                      Viewing Format
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {booking.formats.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFormat(option)}
                          className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                            format === option
                              ? "border-brass bg-brass/15 text-ivory"
                              : "border-hairline bg-atelier text-ash hover:text-ivory"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-ivory">
                        Full Name *
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "booking-name-error" : undefined
                        }
                        placeholder="e.g. Ananya Deshmukh"
                        className="w-full rounded-xl border border-hairline bg-atelier px-4 py-3 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none"
                      />
                      {errors.name && (
                        <span
                          id="booking-name-error"
                          className="mt-1.5 block text-xs text-brass"
                        >
                          {errors.name}
                        </span>
                      )}
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-ivory">
                        WhatsApp / Mobile *
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({
                              ...prev,
                              phone: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "booking-phone-error" : undefined
                        }
                        placeholder="+91 98200 11223"
                        className="w-full rounded-xl border border-hairline bg-atelier px-4 py-3 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none"
                      />
                      {errors.phone && (
                        <span
                          id="booking-phone-error"
                          className="mt-1.5 block text-xs text-brass"
                        >
                          {errors.phone}
                        </span>
                      )}
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-ivory">
                        Preferred Date *
                      </span>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => {
                          setPreferredDate(e.target.value);
                          if (errors.date) {
                            setErrors((prev) => ({ ...prev, date: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={
                          errors.date ? "booking-date-error" : undefined
                        }
                        className="w-full rounded-xl border border-hairline bg-atelier px-4 py-3 text-sm text-ivory focus:border-brass focus:outline-none"
                      />
                      {errors.date && (
                        <span
                          id="booking-date-error"
                          className="mt-1.5 block text-xs text-brass"
                        >
                          {errors.date}
                        </span>
                      )}
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-ivory">
                        City (Optional)
                      </span>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Mumbai, Pune, Delhi..."
                        className="w-full rounded-xl border border-hairline bg-atelier px-4 py-3 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-ivory">
                      Interested Tier or Piece (Optional)
                    </span>
                    <input
                      type="text"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      placeholder="e.g. Bridal Polki Trousseau, Noorani Choker..."
                      className="w-full rounded-xl border border-hairline bg-atelier px-4 py-3 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-ivory">
                      Occasion or Sizing Notes (Optional)
                    </span>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Wedding month, bangle size, or heirloom exchange enquiry..."
                      className="w-full resize-none rounded-xl border border-hairline bg-atelier px-4 py-3 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brass px-6 py-3.5 text-sm font-semibold text-brassInk transition-opacity hover:opacity-95"
                  >
                    <span>{booking.submitLabel}</span>
                  </button>
                </form>
              </div>

              {submittedSummary && (
                <div className="mt-6 rounded-2xl border border-brass/50 bg-atelier p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-brass"
                      aria-hidden="true"
                    />
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-semibold text-ivory">
                          Appointment brief ready for our concierge
                        </p>
                        <p className="mt-1 text-sm text-ash">
                          Tap below to send your pre-filled viewing request
                          directly on WhatsApp.
                        </p>
                      </div>
                      <a
                        href={buildWhatsAppUrl(submittedSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-brassInk transition-opacity hover:opacity-90"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send Booking on WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Right 6 columns: Google Maps Embed & Salon Details */}
          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between space-y-6 rounded-3xl border border-hairline bg-onyx p-6 sm:p-8 lg:p-10">
              <div className="overflow-hidden rounded-2xl border border-hairline bg-obsidian">
                <iframe
                  title={`${brand.name} Showroom Location Map`}
                  src={showroom.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[280px] w-full border-0 grayscale contrast-110 transition-all duration-500 hover:grayscale-0 sm:h-[320px]"
                />
              </div>

              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-brass"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5 text-ivory">
                    {showroom.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-1 h-4 w-4 shrink-0 text-brass"
                    aria-hidden="true"
                  />
                  <div className="space-y-1 text-ash">
                    <p className="text-ivory">{showroom.hours.weekdays}</p>
                    <p>{showroom.hours.sunday}</p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-ash">
                  {showroom.privateViewingNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <a
                    href={`tel:${contact.displayPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 font-medium text-ivory transition-colors hover:text-brass tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-brass" aria-hidden="true" />
                    <span>{contact.displayPhone}</span>
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 font-medium text-ivory transition-colors hover:text-brass"
                  >
                    <Mail className="h-4 w-4 text-brass" aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                </div>

                <a
                  href={showroom.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-4 py-2 text-sm font-medium text-ivory transition-colors hover:border-brass hover:text-brass"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
