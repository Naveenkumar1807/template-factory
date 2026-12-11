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
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { accentBarClasses, buildWhatsAppUrl } from "@/lib/theme";
import { RevealBlock } from "@/components/ScrollReveal";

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = patientName.trim();
    const cleanedPhone = phone.replace(/\s+/g, "");

    if (trimmedName.length < 2) {
      setError("Please enter the patient's full name.");
      return;
    }
    if (!/^[+0-9()-]{8,15}$/.test(cleanedPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!date) {
      setError("Please select a preferred appointment date.");
      return;
    }

    const codeNum = Math.floor(1000 + Math.random() * 9000);
    setReceipt({
      refCode: `KSS-${codeNum}`,
      patientName: trimmedName,
      phone: cleanedPhone,
      doctor,
      treatment,
      date,
      slot,
      visitType,
      notes: notes.trim(),
    });
  };

  const whatsappReceiptMessage = receipt
    ? `Namaste ${siteConfig.brand.name}! Booking Pass ${receipt.refCode}\nPatient: ${receipt.patientName}\nMobile: ${receipt.phone}\nDoctor: ${receipt.doctor}\nService: ${receipt.treatment}\nDate: ${receipt.date} (${receipt.slot})\nVisit Type: ${receipt.visitType}${receipt.notes ? `\nNotes: ${receipt.notes}` : ""}`
    : siteConfig.whatsapp.defaultMessage;

  return (
    <section
      id="appointment"
      className="border-b border-border bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal">
                Section {siteConfig.appointment.sectionIndex} · Appointments &amp; Location
              </span>
              <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
                {siteConfig.appointment.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {siteConfig.appointment.subheading}
            </p>
          </div>
        </RevealBlock>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Appointment Form */}
          <RevealBlock className="lg:col-span-6">
            <div className="border border-border bg-card p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                <h3 className="font-display text-2xl text-ink">
                  Consultation Request
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-teal">
                  Zero Booking Fee
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-muted"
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
                      className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-teal focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-muted"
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
                      className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-teal focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preferred-doctor"
                      className="block text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Preferred Specialist
                    </label>
                    <select
                      id="preferred-doctor"
                      value={doctor}
                      onChange={(e) => setDoctor(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Treatment / Concern
                    </label>
                    <select
                      id="preferred-treatment"
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Preferred Date *
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        id="preferred-date"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      Visit Type
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      {(["First Visit", "Follow-up"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setVisitType(type)}
                          className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${
                            visitType === type
                              ? "border-ink bg-ink text-canvas"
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
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Clinic Session
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {siteConfig.appointment.timeSlots.map((slotOption) => {
                      const active = slot === slotOption;
                      return (
                        <button
                          key={slotOption}
                          type="button"
                          onClick={() => setSlot(slotOption)}
                          className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                            active
                              ? "border-teal bg-teal/12 font-semibold text-teal"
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
                    className="block text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Symptoms or Comfort Preferences (Optional)
                  </label>
                  <textarea
                    id="visit-notes"
                    rows={2}
                    placeholder="e.g. Sensitivity on upper left molar, child's first visit, wheelchair access..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-teal focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-coral/40 bg-coral/10 px-3.5 py-2.5 text-xs font-medium text-coral"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-coral px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.appointment.submitLabel}
                </button>
              </form>

              {receipt && (
                <div
                  role="status"
                  className="mt-6 border border-teal/40 bg-teal/8 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-5 w-5 text-teal"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          Visit Pass Ready ·{" "}
                          <span className="font-mono text-teal">
                            {receipt.refCode}
                          </span>
                        </p>
                        <p className="text-xs text-muted">
                          Tap below to dispatch this summary to our Koramangala
                          reception desk on WhatsApp.
                        </p>
                      </div>
                    </div>
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-teal/20 pt-3 text-xs">
                    <div>
                      <dt className="text-muted">Doctor</dt>
                      <dd className="font-semibold text-ink">{receipt.doctor}</dd>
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
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.appointment.whatsappDispatchLabel}
                  </a>
                </div>
              )}
            </div>
          </RevealBlock>

          {/* Right: Clinic Timings & Google Maps Embed */}
          <RevealBlock delayMs={100} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between gap-6">
              {/* Timings & Address Ledger */}
              <div className="border border-border bg-card p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <h3 className="font-display text-2xl text-ink">
                    Clinic Timings &amp; Address
                  </h3>
                  <Clock className="h-5 w-5 text-amber" aria-hidden="true" />
                </div>

                <div className="mt-5 divide-y divide-border border border-border">
                  {siteConfig.clinic.timings.map((row) => (
                    <div
                      key={row.days}
                      className="relative flex flex-wrap items-center justify-between gap-2 px-4 py-3.5"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-1 ${accentBarClasses[row.accent]}`}
                      />
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          {row.days}
                        </p>
                        <p className="text-xs text-muted">{row.note}</p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-ink sm:text-sm">
                        {row.hours}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-coral"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-ink">
                        {siteConfig.clinic.addressLine1}
                      </p>
                      <p className="text-muted">
                        {siteConfig.clinic.addressLine2}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {siteConfig.clinic.landmark} ·{" "}
                        {siteConfig.clinic.parking}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-5 pt-2 font-mono text-xs">
                    <a
                      href={siteConfig.clinic.phoneHref}
                      className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-teal"
                    >
                      <Phone className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                      {siteConfig.clinic.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${siteConfig.clinic.email}`}
                      className="inline-flex items-center gap-1.5 text-muted hover:text-ink"
                    >
                      <Mail className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                      {siteConfig.clinic.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="overflow-hidden border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-5 py-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                    Koramangala 4th Block Map
                  </span>
                  <a
                    href={siteConfig.clinic.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-teal hover:underline"
                  >
                    Open Directions
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <div className="relative h-[260px] w-full bg-surface sm:h-[290px]">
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
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
