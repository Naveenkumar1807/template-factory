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
import { Reveal } from "@/components/Reveal";
import { useToast } from "@/components/Toast";

interface DemoBookingAndMapProps {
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
  scholarshipInterest: boolean;
}

export function DemoBookingAndMap({
  selectedCourseId,
  selectedBatchId,
  onCourseChange,
  onBatchChange,
}: DemoBookingAndMapProps) {
  const { demoBooking, coursesSection, timetableSection, contact } = siteConfig;
  const { showToast } = useToast();

  const [studentName, setStudentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [mode, setMode] = useState(
    demoBooking.formLabels.modes[0] ?? "Offline Classroom (Indiranagar)"
  );
  const [scholarshipInterest, setScholarshipInterest] = useState(false);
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
    const cleanedDigits = parentPhone.replace(/[^\d]/g, "");

    if (trimmedName.length < 2) {
      const msg = "Please enter the student's full name.";
      setError(msg);
      showToast({
        title: "Missing student name",
        description: msg,
        variant: "error",
      });
      return;
    }

    if (cleanedDigits.length < 10) {
      const msg = "Please enter a valid 10-digit parent WhatsApp number.";
      setError(msg);
      showToast({
        title: "Check WhatsApp number",
        description: msg,
        variant: "error",
      });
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
      ((trimmedName.length * 37 + cleanedDigits.length * 19) % 899) + 100;
    const referenceCode = `SKP-2026-${numericSeed}`;

    setReceipt({
      referenceCode,
      studentName: trimmedName,
      parentPhone: parentPhone.trim(),
      courseTitle: course?.title ?? "Selected Track",
      batchLabel: batch
        ? `${batch.batchCode} · ${batch.timing} (${batch.days})`
        : "Next Available Batch",
      mode,
      scholarshipInterest,
    });

    showToast({
      title: "Demo seat provisionally reserved",
      description: `Reference ${referenceCode} is ready for WhatsApp confirmation.`,
      variant: "success",
    });
  };

  const whatsappDispatchUrl = receipt
    ? `https://wa.me/${contact.whatsapp.numberE164}?text=${encodeURIComponent(
        `Namaste! Demo seat request (${receipt.referenceCode}):\nStudent: ${receipt.studentName}\nParent Phone: ${receipt.parentPhone}\nTrack: ${receipt.courseTitle}\nBatch: ${receipt.batchLabel}\nMode: ${receipt.mode}${
          receipt.scholarshipInterest
            ? "\nScholarship Assessment: Yes (Sunday 10:00 AM)"
            : ""
        }`
      )}`
    : "#";

  return (
    <section
      id="demo-booking"
      aria-labelledby="demo-heading"
      className="bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              {demoBooking.eyebrow}
            </p>
            <h2
              id="demo-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
            >
              {demoBooking.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {demoBooking.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Demo-Class Sign-Up Form */}
          <Reveal className="lg:col-span-6">
            <div className="rounded-3xl bg-canvas p-6 ring-1 ring-rule/60 sm:p-8">
              {receipt ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3.5 border-b border-rule/60 pb-5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent tabular-nums">
                        Reference {receipt.referenceCode}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-medium text-ink">
                        {demoBooking.formLabels.successTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {demoBooking.formLabels.successNote}
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 rounded-2xl bg-surface p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-muted">Student</dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {receipt.studentName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-muted">
                        Parent WhatsApp
                      </dt>
                      <dd className="mt-1 font-medium tabular-nums text-ink">
                        {receipt.parentPhone}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-muted">
                        Course &amp; Batch
                      </dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {receipt.courseTitle}
                      </dd>
                      <dd className="mt-0.5 text-sm text-muted">
                        {receipt.batchLabel} · {receipt.mode}
                      </dd>
                      {receipt.scholarshipInterest && (
                        <dd className="mt-1.5 text-xs font-medium text-accent">
                          Includes Sunday 10:00 AM Scholarship Assessment
                        </dd>
                      )}
                    </div>
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappDispatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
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
                        setScholarshipInterest(false);
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-surface px-5 py-3.5 text-sm font-medium text-ink ring-1 ring-rule/70 hover:bg-surface-alt"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>{demoBooking.formLabels.resetButton}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <ul className="space-y-2 border-b border-rule/60 pb-5 text-sm text-muted">
                    {demoBooking.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block text-sm font-medium text-ink"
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
                        className="mt-2 w-full rounded-xl bg-surface px-4 py-3 text-base text-ink ring-1 ring-rule/70 placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="parent-phone"
                        className="block text-sm font-medium text-ink"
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
                        className="mt-2 w-full rounded-xl bg-surface px-4 py-3 text-base tabular-nums text-ink ring-1 ring-rule/70 placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="course-select"
                      className="block text-sm font-medium text-ink"
                    >
                      {demoBooking.formLabels.courseSelect}
                    </label>
                    <select
                      id="course-select"
                      value={selectedCourseId}
                      onChange={(e) => onCourseChange(e.target.value)}
                      className="mt-2 w-full rounded-xl bg-surface px-4 py-3 text-base text-ink ring-1 ring-rule/70 focus:outline-none focus:ring-2 focus:ring-accent"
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
                      className="block text-sm font-medium text-ink"
                    >
                      {demoBooking.formLabels.batchSelect}
                    </label>
                    <select
                      id="batch-select"
                      value={selectedBatchId}
                      onChange={(e) => onBatchChange(e.target.value)}
                      className="mt-2 w-full rounded-xl bg-surface px-4 py-3 text-sm tabular-nums text-ink ring-1 ring-rule/70 focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      {availableBatches.map((batch) => (
                        <option key={batch.id} value={batch.id}>
                          {batch.batchCode} · {batch.timing} · {batch.days} (
                          {batch.seatsRemaining} seats left)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-ink">
                      {demoBooking.formLabels.modeLabel}
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {demoBooking.formLabels.modes.map((item) => {
                        const checked = mode === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => setMode(item)}
                            className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                              checked
                                ? "bg-accent text-accent-ink"
                                : "bg-surface text-ink ring-1 ring-rule/70 hover:bg-surface-alt"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-surface/70 px-4 py-3 text-sm text-ink">
                    <input
                      type="checkbox"
                      checked={scholarshipInterest}
                      onChange={(e) => setScholarshipInterest(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded accent-accent"
                    />
                    <span>{demoBooking.formLabels.scholarshipInterest}</span>
                  </label>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl bg-surface px-4 py-3 text-sm font-medium text-accent ring-1 ring-accent/40"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-accent px-6 py-4 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {demoBooking.formLabels.submitButton}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Campus Details & Google Maps Embed */}
          <Reveal delayMs={90} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-canvas ring-1 ring-rule/60">
              <div className="grid grid-cols-1 gap-5 border-b border-rule/60 p-6 sm:grid-cols-2 sm:p-7">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-ink">
                      {contact.addressLine1}
                    </p>
                    <p className="mt-0.5 text-muted">
                      {contact.addressLine2}, {contact.cityPin}
                    </p>
                    <p className="mt-1.5 text-xs text-muted">
                      {contact.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <a
                      href={contact.phoneHref}
                      className="font-semibold tabular-nums text-ink hover:text-accent"
                    >
                      {contact.phoneDisplay}
                    </a>
                    <p className="mt-0.5 text-muted">{contact.email}</p>
                    <p className="mt-1.5 text-xs text-muted">
                      {contact.officeHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[300px] flex-1 bg-surface-alt">
                <iframe
                  title={contact.googleMaps.title}
                  src={contact.googleMaps.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[300px] w-full border-0 grayscale-[15%] contrast-[1.02]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule/60 px-6 py-4">
                <span className="text-sm text-muted">
                  Walk-in Parent Counselling · Mon–Sat
                </span>
                <a
                  href={contact.googleMaps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
