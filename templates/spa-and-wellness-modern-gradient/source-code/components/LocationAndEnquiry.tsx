"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";
import { useEnquiry, type EnquiryType, type GuestMode } from "./EnquiryProvider";
import { useToast } from "./ToastProvider";
import { Reveal } from "./Reveal";

interface FormErrors {
  guestName?: string;
  phone?: string;
  email?: string;
  preferredDate?: string;
}

export function LocationAndEnquiry() {
  const { contact, brand, enquiryForm, treatments, packages } = siteConfig;
  const { prefill, clearPrefill } = useEnquiry();
  const { showToast } = useToast();

  const [enquiryType, setEnquiryType] = useState<EnquiryType>("ritual");
  const [guestMode, setGuestMode] = useState<GuestMode>("solo");
  const [selectionName, setSelectionName] = useState<string>(
    treatments.items[0]?.title ?? ""
  );
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(enquiryForm.timeSlots[0] ?? "");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setEnquiryType(prefill.enquiryType);
    setGuestMode(prefill.guestMode);
    setSelectionName(prefill.selectionName);
    if (prefill.notes) {
      setNotes(prefill.notes);
    }
    setSubmittedSummary(null);
  }, [prefill]);

  const selectionOptions =
    enquiryType === "ritual"
      ? treatments.items.map((t) => t.title)
      : enquiryType === "package"
        ? packages.items.map((p) => p.name)
        : ["₹2,500 Gift Voucher", "₹5,000 Gift Voucher", "₹10,000 Gift Voucher", "₹15,000 Gift Voucher"];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (guestName.trim().length < 2) {
      nextErrors.guestName = "Please enter your full name.";
    }
    const digitsOnly = phone.replace(/[^\d]/g, "");
    if (digitsOnly.length < 10) {
      nextErrors.phone = "Enter a valid 10-digit mobile or WhatsApp number.";
    }
    if (email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!preferredDate) {
      nextErrors.preferredDate = "Please select a preferred date.";
    }
    return nextErrors;
  };

  const buildSummaryMessage = () =>
    [
      `Namaste ${brand.shortName}! Reservation / Enquiry request:`,
      `Name: ${guestName.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Enquiry Type: ${enquiryType} (${guestMode === "couple" ? "Couple Suite" : "Solo Guest"})`,
      `Selection: ${selectionName}`,
      `Date & Slot: ${preferredDate} · ${timeSlot}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const message = buildSummaryMessage();
    setSubmittedSummary(message);
    showToast(
      "Enquiry prepared for the Sanctuary Concierge",
      "You can hand off directly on WhatsApp or await our call back."
    );
  };

  return (
    <section
      id="visit"
      className="relative overflow-hidden border-b hairline bg-[var(--color-surface-alt)] aurora-canvas py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Band: Validated Reservation & Voucher Enquiry Form */}
        <Reveal>
          <div
            id="visit-enquiry"
            className="glass-card scroll-mt-24 rounded-[2.25rem] p-6 shadow-xl sm:p-10 lg:p-14"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  07 · {enquiryForm.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl">
                  {enquiryForm.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
                  {enquiryForm.subtitle}
                </p>

                {prefill && (
                  <div className="mt-6 flex items-start justify-between gap-3 rounded-2xl border border-[var(--color-primary)]/35 bg-[var(--color-surface)] p-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                        Prefilled Selection
                      </p>
                      <p className="mt-1 text-sm font-medium text-[var(--color-text)]">
                        {prefill.selectionName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={clearPrefill}
                      aria-label="Clear prefilled selection"
                      className="rounded-lg p-1 text-[var(--color-muted)] hover:text-[var(--color-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {submittedSummary && (
                  <div
                    role="status"
                    className="mt-6 rounded-2xl border border-[var(--color-primary)]/40 bg-[var(--color-surface)] p-5"
                  >
                    <div className="flex items-center gap-2 text-[var(--color-primary)]">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      <p className="text-sm font-semibold">
                        Request ready for concierge confirmation
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                      Click below to send your pre-formatted summary directly to
                      our Indiranagar WhatsApp desk.
                    </p>
                    <a
                      href={buildWhatsAppUrl(submittedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-terracotta mt-4 inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] shadow-md transition hover:opacity-95"
                    >
                      <span>{enquiryForm.whatsappSubmitLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="min-w-0 space-y-5 lg:col-span-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {enquiryForm.enquiryTypes.map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        aria-pressed={enquiryType === type.value}
                        onClick={() => {
                          setEnquiryType(type.value);
                          if (type.value === "ritual") {
                            setSelectionName(treatments.items[0]?.title ?? "");
                          } else if (type.value === "package") {
                            setSelectionName(packages.items[0]?.name ?? "");
                          } else {
                            setSelectionName("₹5,000 Gift Voucher");
                          }
                        }}
                        className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                          enquiryType === type.value
                            ? "btn-terracotta shadow-sm"
                            : "glass-pill-muted text-[var(--color-muted)] hover:text-[var(--color-text)]"
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex rounded-full border hairline bg-[var(--color-surface)] p-1">
                    {(["solo", "couple"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={guestMode === mode}
                        onClick={() => setGuestMode(mode)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] transition ${
                          guestMode === mode
                            ? "bg-[var(--color-text)] text-[var(--color-surface)]"
                            : "text-[var(--color-muted)]"
                        }`}
                      >
                        {mode === "solo" ? "Solo" : "Couple"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      aria-invalid={Boolean(errors.guestName)}
                      placeholder="Ananya Deshmukh"
                      className="editorial-input mt-2 w-full rounded-2xl px-4 py-3 text-sm"
                    />
                    {errors.guestName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[var(--color-accent)]">
                        {errors.guestName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
                    >
                      Mobile / WhatsApp *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+91 98450 00000"
                      className="editorial-input mt-2 w-full rounded-2xl px-4 py-3 text-sm"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[var(--color-accent)]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="guest@example.com"
                      className="editorial-input mt-2 w-full rounded-2xl px-4 py-3 text-sm"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[var(--color-accent)]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-selection"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
                    >
                      Ritual / Package / Voucher
                    </label>
                    <select
                      id="enquiry-selection"
                      value={
                        selectionOptions.includes(selectionName)
                          ? selectionName
                          : selectionName || selectionOptions[0]
                      }
                      onChange={(e) => setSelectionName(e.target.value)}
                      className="editorial-input mt-2 w-full rounded-2xl px-4 py-3 text-sm"
                    >
                      {!selectionOptions.includes(selectionName) &&
                        selectionName && (
                          <option value={selectionName}>{selectionName}</option>
                        )}
                      {selectionOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="enquiry-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      aria-invalid={Boolean(errors.preferredDate)}
                      className="editorial-input mt-2 w-full rounded-2xl px-4 py-3 text-sm"
                    />
                    {errors.preferredDate && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[var(--color-accent)]">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-slot"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
                    >
                      Preferred Window
                    </label>
                    <select
                      id="enquiry-slot"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="editorial-input mt-2 w-full rounded-2xl px-4 py-3 text-sm"
                    >
                      {enquiryForm.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
                  >
                    Preferences, Allergies or Gift Note
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share pressure preferences, pregnancy trimester, or voucher personalization notes..."
                    className="editorial-input mt-2 w-full rounded-2xl px-4 py-3 text-sm"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    className="btn-terracotta inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] shadow-lg transition hover:scale-[1.01] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <span>{enquiryForm.submitLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      guestName.trim()
                        ? buildSummaryMessage()
                        : undefined
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill-muted inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text)] transition hover:border-[var(--color-primary)]"
                  >
                    <span>{enquiryForm.whatsappSubmitLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </form>
            </div>
          </div>
        </Reveal>

        {/* Bottom Band: Sanctuary Details + Google Maps */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="glass-card flex min-w-0 flex-col justify-between rounded-[2.25rem] p-6 sm:p-9 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                {contact.eyebrow}
              </p>
              <h3 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[var(--color-text)] sm:text-4xl">
                {contact.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
                {contact.subtitle}
              </p>

              <dl className="mt-7 divide-y hairline border-y hairline text-sm">
                <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-3">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Address
                  </dt>
                  <dd className="text-[var(--color-text)] sm:col-span-2">
                    <p className="font-medium">{contact.addressLine1}</p>
                    <p className="text-[var(--color-muted)]">
                      {contact.addressLine2}
                    </p>
                    <p className="text-[var(--color-muted)]">
                      {contact.cityStatePin}
                    </p>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-3">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Hours
                  </dt>
                  <dd className="space-y-1 text-[var(--color-text)] sm:col-span-2">
                    {contact.hours.map((slot) => (
                      <p key={slot.days}>
                        <span className="font-medium">{slot.days}:</span>{" "}
                        <span className="text-[var(--color-muted)]">
                          {slot.time}
                        </span>
                      </p>
                    ))}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-3">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Concierge
                  </dt>
                  <dd className="space-y-1 sm:col-span-2">
                    <a
                      href={contact.phoneHref}
                      className="block text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)]"
                    >
                      {contact.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${contact.email}`}
                      className="block break-all text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)]"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-3">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Valet
                  </dt>
                  <dd className="text-sm leading-relaxed text-[var(--color-muted)] sm:col-span-2">
                    {contact.parkingNote}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-terracotta inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] shadow-md transition hover:opacity-95"
              >
                <span>Concierge Chat</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill-muted inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text)] transition hover:border-[var(--color-primary)]"
              >
                <span>{contact.directionsLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="glass-card min-w-0 overflow-hidden rounded-[2.25rem] p-3 lg:col-span-7">
            <iframe
              title={`Map to ${brand.name}`}
              src={contact.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full rounded-[1.75rem] border-0 grayscale-[20%] transition duration-500 hover:grayscale-0 sm:h-[420px] lg:h-full lg:min-h-[460px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
