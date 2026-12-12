"use client";

import { FormEvent, useState } from "react";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

interface VisitAndEnquiryProps {
  onShowToast: (title: string, description?: string) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  eventDate?: string;
  details?: string;
}

export function VisitAndEnquiry({ onShowToast }: VisitAndEnquiryProps) {
  const { contact, brand, visitAndEnquiry } = siteConfig;
  const quickChatUrl = buildWhatsAppLink(contact.whatsappDefaultMessage);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [occasion, setOccasion] = useState<string>(
    visitAndEnquiry.occasionOptions[0],
  );
  const [guestCount, setGuestCount] = useState("12");
  const [egglessPreferred, setEgglessPreferred] = useState(true);
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    const digitsOnly = phone.replace(/[^0-9]/g, "");
    if (digitsOnly.length < 10) {
      next.phone = "Enter a valid 10-digit mobile or WhatsApp number.";
    }
    if (!eventDate) {
      next.eventDate = "Please select your preferred event or pickup date.";
    }
    if (details.trim().length < 10) {
      next.details =
        "Share a few notes on flavours, loaves, or dietary preferences (min 10 characters).";
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const summaryText = [
      `Namaste ${brand.name}!`,
      `Catering / Custom Cake Enquiry from ${name.trim()} (${phone.trim()})`,
      `Occasion: ${occasion}`,
      `Date: ${eventDate} · Approx. Guests: ${guestCount}`,
      `Eggless Preferred: ${egglessPreferred ? "Yes" : "Flexible"}`,
      `Notes: ${details.trim()}`,
    ].join("\n");

    setSubmittedSummary(summaryText);
    onShowToast(
      "Enquiry received by our Bandra counter",
      "You can also tap below to open your enquiry directly in WhatsApp for faster confirmation.",
    );
  };

  return (
    <section
      id="visit"
      className="mesh-aura-light border-t border-border/70 bg-surface/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Final CTA Band */}
        <Reveal>
          <div className="rounded-[2.25rem] bg-card p-8 shadow-sm sm:p-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-jaggery">
                  {visitAndEnquiry.ctaEyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {visitAndEnquiry.ctaTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {visitAndEnquiry.ctaSubtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={quickChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-bg-warm inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp {contact.whatsappDisplay}</span>
                </a>
                <a
                  href={contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-jaggery"
                >
                  <span>Directions to Chapel Road</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Enquiry Form + Location & Google Map */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Catering & Custom Cake Enquiry Form */}
          <div className="rounded-[2rem] bg-card p-6 shadow-sm sm:p-9 lg:col-span-6">
            <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              {visitAndEnquiry.formTitle}
            </h3>
            <p className="mt-2 text-base text-muted">
              {visitAndEnquiry.formSubtitle}
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-7 space-y-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-semibold text-ink"
                  >
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Kavya Menon"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-2xl border border-border bg-surface/70 px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-jaggery focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-jaggery">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-semibold text-ink"
                  >
                    WhatsApp / Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+91 98204 11890"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-1.5 w-full rounded-2xl border border-border bg-surface/70 px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-jaggery focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-jaggery">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-occasion"
                    className="block text-sm font-semibold text-ink"
                  >
                    Occasion / Order Type
                  </label>
                  <select
                    id="enquiry-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-border bg-surface/70 px-4 py-3 text-base text-ink focus:border-jaggery focus:outline-none"
                  >
                    {visitAndEnquiry.occasionOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-guests"
                    className="block text-sm font-semibold text-ink"
                  >
                    Guests
                  </label>
                  <input
                    id="enquiry-guests"
                    type="number"
                    min="2"
                    max="250"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-border bg-surface/70 px-4 py-3 text-base text-ink focus:border-jaggery focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="block text-sm font-semibold text-ink"
                  >
                    Event / Pickup Date
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => {
                      setEventDate(e.target.value);
                      if (errors.eventDate)
                        setErrors((prev) => ({ ...prev, eventDate: undefined }));
                    }}
                    aria-invalid={Boolean(errors.eventDate)}
                    className="mt-1.5 w-full rounded-2xl border border-border bg-surface/70 px-4 py-3 text-base text-ink focus:border-jaggery focus:outline-none"
                  />
                  {errors.eventDate && (
                    <p className="mt-1 text-xs font-medium text-jaggery">
                      {errors.eventDate}
                    </p>
                  )}
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border bg-surface/60 px-4 py-3 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={egglessPreferred}
                    onChange={(e) => setEgglessPreferred(e.target.checked)}
                    className="h-4 w-4 accent-[#D97724]"
                  />
                  <span>100% Eggless tray required</span>
                </label>
              </div>

              <div>
                <label
                  htmlFor="enquiry-details"
                  className="block text-sm font-semibold text-ink"
                >
                  Flavours, Loaf Counts or Custom Notes
                </label>
                <textarea
                  id="enquiry-details"
                  rows={3}
                  value={details}
                  onChange={(e) => {
                    setDetails(e.target.value);
                    if (errors.details)
                      setErrors((prev) => ({ ...prev, details: undefined }));
                  }}
                  placeholder="Tell us about your event, preferred pastry mix, or custom cake message..."
                  aria-invalid={Boolean(errors.details)}
                  className="mt-1.5 w-full rounded-2xl border border-border bg-surface/70 px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-jaggery focus:outline-none"
                />
                {errors.details && (
                  <p className="mt-1 text-xs font-medium text-jaggery">
                    {errors.details}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="gradient-bg-warm inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Catering Enquiry</span>
                </button>

                {submittedSummary && (
                  <a
                    href={buildWhatsAppLink(submittedSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-jaggery bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-jaggery/10"
                  >
                    <MessageCircle className="h-4 w-4 text-jaggery" aria-hidden="true" />
                    <span>Send Copy on WhatsApp</span>
                  </a>
                )}
              </div>
            </form>
          </div>

          {/* Bakehouse Details + Google Maps */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="rounded-[2rem] bg-card p-6 shadow-sm sm:p-8">
              <p className="text-sm font-semibold text-jaggery">
                Visit the Bakehouse
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-ink sm:text-3xl">
                {brand.neighbourhood}
              </h3>

              <div className="mt-5 space-y-4 text-base">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-jaggery"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ink">
                      {contact.addressLine1}
                    </p>
                    <p className="text-sm text-muted">{contact.addressLine2}</p>
                    <p className="text-sm text-muted">{contact.cityPin}</p>
                    <p className="mt-1 text-xs text-muted/90">
                      {contact.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-1 h-4 w-4 shrink-0 text-jaggery"
                    aria-hidden="true"
                  />
                  <div className="w-full space-y-1.5 text-sm">
                    {contact.hours.map((entry) => (
                      <div
                        key={entry.days}
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <span className="font-medium text-ink">
                          {entry.days}
                        </span>
                        <span className="text-muted">{entry.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-5 border-t border-border/70 pt-4 text-sm">
                  <a
                    href={`tel:${contact.phoneDisplay.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
                  >
                    <Phone className="h-4 w-4 text-jaggery" aria-hidden="true" />
                    <span>{contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
                  >
                    <Mail className="h-4 w-4 text-jaggery" aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-hidden rounded-[2rem] bg-card shadow-sm">
              <iframe
                title={`Google Maps location for ${brand.name} in ${brand.neighbourhood}`}
                src={contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[280px] w-full border-0 sm:h-[320px] lg:h-full lg:min-h-[300px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
