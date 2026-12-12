"use client";

import React, { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/theme";
import { Reveal } from "@/components/Reveal";

interface AppointmentAndLocationProps {
  preselectedDoctor: string;
  preselectedTreatment: string;
}

interface BookingReceipt {
  refCode: string;
  patientName: string;
  phone: string;
  doctor: string;
  treatment: string;
  date: string;
  slot: string;
  visitType: "First Visit" | "Follow-up";
  notes: string;
}

export function AppointmentAndLocation({
  preselectedDoctor,
  preselectedTreatment,
}: AppointmentAndLocationProps) {
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [doctor, setDoctor] = useState(
    preselectedDoctor || siteConfig.doctors.list[0]?.name || ""
  );
  const [treatment, setTreatment] = useState(
    preselectedTreatment || siteConfig.treatments.items[0]?.title || ""
  );
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(siteConfig.appointment.timeSlots[0]);
  const [visitType, setVisitType] = useState<"First Visit" | "Follow-up">(
    "First Visit"
  );
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedDoctor) setDoctor(preselectedDoctor);
  }, [preselectedDoctor]);

  useEffect(() => {
    if (preselectedTreatment) setTreatment(preselectedTreatment);
  }, [preselectedTreatment]);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const iso = tomorrow.toISOString().split("T")[0];
    setDate((prev) => prev || iso);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = patientName.trim();
    const cleanedPhone = phone.replace(/\s+/g, "");

    if (trimmedName.length < 2) {
      setError("Please enter the patient's full name.");
      return;
    }
    if (!/^[+0-9()-]{10,15}$/.test(cleanedPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!date) {
      setError("Please select a preferred appointment date.");
      return;
    }

    const codeNum = Math.floor(1000 + Math.random() * 9000);
    const refCode = `KSS-${codeNum}`;
    setReceipt({
      refCode,
      patientName: trimmedName,
      phone: cleanedPhone,
      doctor,
      treatment,
      date,
      slot,
      visitType,
      notes: notes.trim(),
    });
    setToastMessage(
      `Visit Pass ${refCode} created for ${trimmedName}. Tap "Send Visit Pass on WhatsApp" to confirm with reception.`
    );
  };

  const whatsappReceiptMessage = receipt
    ? `Namaste ${siteConfig.brand.name}! Booking Pass ${receipt.refCode}\nPatient: ${receipt.patientName}\nMobile: ${receipt.phone}\nDoctor: ${receipt.doctor}\nService: ${receipt.treatment}\nDate: ${receipt.date} (${receipt.slot})\nVisit Type: ${receipt.visitType}${receipt.notes ? `\nNotes: ${receipt.notes}` : ""}`
    : siteConfig.whatsapp.defaultMessage;

  return (
    <section
      id="appointment"
      className="border-t border-border/70 bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.appointment.heading}
              </h2>
            </div>
            <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.appointment.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Appointment Form */}
          <Reveal className="lg:col-span-6">
            <div className="rounded-3xl bg-card p-6 shadow-sm ring-1 ring-border/70 sm:p-9">
              <div className="mb-6 flex items-center justify-between border-b border-border/70 pb-4">
                <h3 className="font-display text-2xl text-ink">
                  Consultation Request
                </h3>
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                  Zero Booking Fee
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-ink"
                    >
                      Patient Full Name *
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      placeholder="e.g. Priya Sharma"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-medium text-ink"
                    >
                      Mobile / WhatsApp (+91) *
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      placeholder="e.g. 98450 12345"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preferred-doctor"
                      className="block text-sm font-medium text-ink"
                    >
                      Preferred Specialist
                    </label>
                    <select
                      id="preferred-doctor"
                      value={doctor}
                      onChange={(e) => setDoctor(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-base text-ink focus:border-accent focus:outline-none"
                    >
                      {siteConfig.doctors.list.map((doc) => (
                        <option key={doc.id} value={doc.name}>
                          {doc.name}
                        </option>
                      ))}
                      <option value="First Available MDS Specialist">
                        First Available MDS Specialist
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-treatment"
                      className="block text-sm font-medium text-ink"
                    >
                      Treatment / Concern
                    </label>
                    <select
                      id="preferred-treatment"
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-base text-ink focus:border-accent focus:outline-none"
                    >
                      {siteConfig.treatments.items.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                      <option value="Toothache / Urgent Dental Checkup">
                        Toothache / Urgent Dental Checkup
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-sm font-medium text-ink"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="preferred-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-base text-ink focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-ink">
                      Visit Type
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                      {(["First Visit", "Follow-up"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setVisitType(type)}
                          className={`rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
                            visitType === type
                              ? "border-accent bg-accent text-accent-ink"
                              : "border-border bg-canvas text-muted hover:text-ink"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-medium text-ink">
                    Preferred Clinic Session
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {siteConfig.appointment.timeSlots.map((slotOption) => {
                      const active = slot === slotOption;
                      return (
                        <button
                          key={slotOption}
                          type="button"
                          onClick={() => setSlot(slotOption)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                            active
                              ? "border-accent bg-accent-soft font-semibold text-accent"
                              : "border-border bg-canvas text-muted hover:text-ink"
                          }`}
                        >
                          {slotOption}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="visit-notes"
                    className="block text-sm font-medium text-ink"
                  >
                    Symptoms or Comfort Preferences (Optional)
                  </label>
                  <textarea
                    id="visit-notes"
                    rows={2}
                    placeholder="e.g. Sensitivity on upper left molar, child's first visit, wheelchair access..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-400/50 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-300"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-accent-ink shadow-sm transition-colors hover:bg-accent-hover"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.appointment.submitLabel}
                </button>
              </form>

              {receipt && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-accent/35 bg-accent-soft p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-base font-semibold text-ink">
                        Visit Pass Ready ·{" "}
                        <span className="text-accent">{receipt.refCode}</span>
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        Tap below to send your pre-filled summary to our
                        Koramangala reception desk on WhatsApp.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-accent/20 pt-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-muted">Specialist</dt>
                      <dd className="font-semibold text-ink">
                        {receipt.doctor}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">Date &amp; Session</dt>
                      <dd className="font-semibold text-ink">
                        {receipt.date} · {receipt.slot}
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={buildWhatsAppUrl(whatsappReceiptMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.appointment.whatsappDispatchLabel}
                  </a>
                </div>
              )}
            </div>
          </Reveal>

          {/* Right: Clinic Timings & Google Maps Embed */}
          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="rounded-3xl bg-card p-6 shadow-sm ring-1 ring-border/70 sm:p-9">
                <div className="flex items-center justify-between border-b border-border/70 pb-4">
                  <h3 className="font-display text-2xl text-ink">
                    Clinic Timings &amp; Address
                  </h3>
                  <Clock
                    className="h-5 w-5 text-accent"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-5 divide-y divide-border/70 rounded-2xl border border-border/70 bg-canvas">
                  {siteConfig.clinic.timings.map((row) => (
                    <div
                      key={row.days}
                      className="flex flex-wrap items-center justify-between gap-2 px-5 py-4"
                    >
                      <div>
                        <p className="text-base font-semibold text-ink">
                          {row.days}
                        </p>
                        <p className="text-sm text-muted">{row.note}</p>
                      </div>
                      <span className="text-sm font-semibold text-accent sm:text-base">
                        {row.hours}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-4 text-base">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-1 h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-ink">
                        {siteConfig.clinic.addressLine1}
                      </p>
                      <p className="text-muted">
                        {siteConfig.clinic.addressLine2}
                      </p>
                      <p className="mt-1.5 text-sm text-muted">
                        {siteConfig.clinic.landmark} ·{" "}
                        {siteConfig.clinic.parking}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-6 pt-2 text-sm">
                    <a
                      href={siteConfig.clinic.phoneHref}
                      className="inline-flex items-center gap-2 font-semibold text-ink transition-colors hover:text-accent"
                    >
                      <Phone
                        className="h-4 w-4 text-accent"
                        aria-hidden="true"
                      />
                      {siteConfig.clinic.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${siteConfig.clinic.email}`}
                      className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
                    >
                      <Mail
                        className="h-4 w-4 text-accent"
                        aria-hidden="true"
                      />
                      {siteConfig.clinic.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border/70">
                <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
                  <span className="text-sm font-semibold text-ink">
                    Koramangala 4th Block Map
                  </span>
                  <a
                    href={siteConfig.clinic.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                  >
                    Open Directions
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="relative h-[270px] w-full bg-surface sm:h-[300px]">
                  <iframe
                    title={`${siteConfig.brand.name} Google Maps Location`}
                    src={siteConfig.clinic.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Accessible Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-5 z-50 flex max-w-md items-start gap-3 rounded-2xl border border-accent/40 bg-card p-4 shadow-xl ring-1 ring-border"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-accent"
            aria-hidden="true"
          />
          <p className="text-sm font-medium leading-relaxed text-ink">
            {toastMessage}
          </p>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="rounded-full p-1 text-muted transition-colors hover:bg-surface hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
