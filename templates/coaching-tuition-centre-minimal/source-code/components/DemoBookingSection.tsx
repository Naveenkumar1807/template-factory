"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { ScrollReveal } from "@/components/ScrollReveal";

interface DemoBookingSectionProps {
  selectedCourseId: string;
  selectedBatchId: string;
  onCourseChange: (courseId: string) => void;
  onBatchChange: (batchId: string) => void;
}

interface BookingReceipt {
  referenceCode: string;
  studentName: string;
  parentPhone: string;
  courseTitle: string;
  batchLabel: string;
  mode: string;
}

export function DemoBookingSection({
  selectedCourseId,
  selectedBatchId,
  onCourseChange,
  onBatchChange,
}: DemoBookingSectionProps) {
  const { demoBooking, coursesSection, timetableSection, contact } = siteConfig;

  const [studentName, setStudentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [mode, setMode] = useState(demoBooking.formLabels.modes[0] ?? "Offline Classroom");
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const availableBatches = useMemo(() => {
    const matching = timetableSection.batches.filter(
      (b) => b.courseId === selectedCourseId
    );
    return matching.length > 0 ? matching : timetableSection.batches;
  }, [selectedCourseId, timetableSection.batches]);

  useEffect(() => {
    if (!availableBatches.some((b) => b.id === selectedBatchId)) {
      if (availableBatches[0]) {
        onBatchChange(availableBatches[0].id);
      }
    }
  }, [availableBatches, selectedBatchId, onBatchChange]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = studentName.trim();
    const cleanedPhone = parentPhone.replace(/\s+/g, "");

    if (trimmedName.length < 2) {
      setError("Please enter the student's full name.");
      return;
    }
    if (cleanedPhone.replace(/[^\d]/g, "").length < 10) {
      setError("Please enter a valid 10-digit parent WhatsApp number.");
      return;
    }

    setError("");
    const course =
      coursesSection.items.find((c) => c.id === selectedCourseId) ??
      coursesSection.items[0];
    const batch =
      availableBatches.find((b) => b.id === selectedBatchId) ??
      availableBatches[0];

    const numericSeed =
      (trimmedName.length * 37 + cleanedPhone.length * 19) % 899 + 100;

    setReceipt({
      referenceCode: `SKP-2026-${numericSeed}`,
      studentName: trimmedName,
      parentPhone: parentPhone.trim(),
      courseTitle: course?.title ?? "Selected Track",
      batchLabel: batch
        ? `${batch.batchCode} · ${batch.timing} (${batch.days})`
        : "Next Available Batch",
      mode,
    });
  };

  const whatsappDispatchUrl = receipt
    ? `https://wa.me/${contact.whatsapp.numberE164}?text=${encodeURIComponent(
        `Namaste! Demo seat request (${receipt.referenceCode}):\nStudent: ${receipt.studentName}\nParent Phone: ${receipt.parentPhone}\nTrack: ${receipt.courseTitle}\nBatch: ${receipt.batchLabel}\nMode: ${receipt.mode}`
      )}`
    : "#";

  return (
    <section
      id="demo-booking"
      aria-labelledby="demo-heading"
      className="border-b border-rule bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {demoBooking.index}
            </p>
            <h2
              id="demo-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              {demoBooking.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {demoBooking.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Demo-Class Sign-Up Bench */}
          <ScrollReveal className="lg:col-span-6">
            <div className="border border-rule bg-surface p-6 sm:p-8">
              {receipt ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3 border-b border-rule pb-5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                        REF: {receipt.referenceCode}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-medium text-ink">
                        {demoBooking.formLabels.successTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {demoBooking.formLabels.successNote}
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-3 border border-rule bg-canvas p-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Student
                      </dt>
                      <dd className="mt-1 font-medium text-ink">
                        {receipt.studentName}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Parent WhatsApp
                      </dt>
                      <dd className="mt-1 font-mono text-ink">
                        {receipt.parentPhone}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Course &amp; Batch
                      </dt>
                      <dd className="mt-1 font-medium text-ink">
                        {receipt.courseTitle}
                      </dd>
                      <dd className="mt-0.5 font-mono text-xs text-muted">
                        {receipt.batchLabel} · {receipt.mode}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappDispatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-accent-ink transition-opacity hover:opacity-90"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{demoBooking.formLabels.whatsappDispatchButton}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setStudentName("");
                        setParentPhone("");
                      }}
                      className="inline-flex items-center justify-center gap-2 border border-rule bg-canvas px-4 py-3 font-mono text-xs uppercase tracking-wider text-ink hover:border-ink"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{demoBooking.formLabels.resetButton}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <ul className="space-y-2 border-b border-rule pb-5 text-xs text-muted">
                    {demoBooking.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block font-mono text-[11px] uppercase tracking-wider text-ink"
                      >
                        {demoBooking.formLabels.studentName}
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder={demoBooking.formLabels.studentNamePlaceholder}
                        className="mt-2 w-full border border-rule bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="parent-phone"
                        className="block font-mono text-[11px] uppercase tracking-wider text-ink"
                      >
                        {demoBooking.formLabels.parentPhone}
                      </label>
                      <input
                        id="parent-phone"
                        type="tel"
                        required
                        value={parentPhone}
                        onChange={(e) => setParentPhone(e.target.value)}
                        placeholder={demoBooking.formLabels.parentPhonePlaceholder}
                        className="mt-2 w-full border border-rule bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="course-select"
                      className="block font-mono text-[11px] uppercase tracking-wider text-ink"
                    >
                      {demoBooking.formLabels.courseSelect}
                    </label>
                    <select
                      id="course-select"
                      value={selectedCourseId}
                      onChange={(e) => onCourseChange(e.target.value)}
                      className="mt-2 w-full border border-rule bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                    >
                      {coursesSection.items.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.title} ({course.feeInr})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="batch-select"
                      className="block font-mono text-[11px] uppercase tracking-wider text-ink"
                    >
                      {demoBooking.formLabels.batchSelect}
                    </label>
                    <select
                      id="batch-select"
                      value={selectedBatchId}
                      onChange={(e) => onBatchChange(e.target.value)}
                      className="mt-2 w-full border border-rule bg-canvas px-3.5 py-2.5 font-mono text-xs text-ink focus:border-accent focus:outline-none"
                    >
                      {availableBatches.map((batch) => (
                        <option key={batch.id} value={batch.id}>
                          {batch.batchCode} · {batch.timing} · {batch.days} ({batch.seatsRemaining} seats left)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink">
                      {demoBooking.formLabels.modeLabel}
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {demoBooking.formLabels.modes.map((item) => {
                        const checked = mode === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => setMode(item)}
                            className={`border px-3.5 py-2.5 text-left text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                              checked
                                ? "border-accent bg-accent text-accent-ink"
                                : "border-rule bg-canvas text-ink hover:border-ink"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border border-highlight/40 bg-canvas px-3.5 py-2.5 font-mono text-xs text-highlight"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-accent px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {demoBooking.formLabels.submitButton}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Right Campus Details & Google Maps Embed */}
          <ScrollReveal delayMs={90} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between border border-rule bg-surface">
              <div className="grid grid-cols-1 gap-4 border-b border-rule p-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-medium text-ink">{contact.addressLine1}</p>
                    <p className="text-muted">
                      {contact.addressLine2}, {contact.cityPin}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {contact.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <a
                      href={contact.phoneHref}
                      className="font-mono font-medium text-ink hover:text-accent"
                    >
                      {contact.phoneDisplay}
                    </a>
                    <p className="mt-0.5 text-xs text-muted">{contact.email}</p>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {contact.officeHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[290px] flex-1 bg-surface-alt">
                <iframe
                  title={contact.googleMaps.title}
                  src={contact.googleMaps.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[290px] w-full border-0 grayscale-[20%] contrast-[1.02]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-6 py-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Walk-in Parent Counselling · Mon–Sat
                </span>
                <a
                  href={contact.googleMaps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
