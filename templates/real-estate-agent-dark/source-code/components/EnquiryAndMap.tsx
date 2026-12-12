"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { AdvisoryTier, PropertyListing, siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatLakhs } from "@/lib/format";
import { BentoTile } from "./BentoTile";
import { Reveal } from "./Reveal";

interface EnquiryAndMapProps {
  selectedProperty: PropertyListing | null;
  selectedMandateTier: AdvisoryTier | null;
  onClearProperty: () => void;
  onClearMandateTier: () => void;
  onNotify: (title: string, description?: string) => void;
}

export function EnquiryAndMap({
  selectedProperty,
  selectedMandateTier,
  onClearProperty,
  onClearMandateTier,
  onNotify,
}: EnquiryAndMapProps) {
  const formCfg = siteConfig.enquiryForm;

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [locality, setLocality] = useState(formCfg.localities[0]);
  const [budget, setBudget] = useState(formCfg.budgetBrackets[1]);
  const [visitMode, setVisitMode] = useState(formCfg.visitModes[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submittedDocket, setSubmittedDocket] = useState<string | null>(null);

  useEffect(() => {
    if (selectedProperty) {
      setLocality(selectedProperty.locality);
      setNotes(
        `Requesting floorplan & site tour for ${selectedProperty.title} (${selectedProperty.mandateCode}, ${formatLakhs(selectedProperty.priceLakhs)}).`
      );
      setSubmittedDocket(null);
    }
  }, [selectedProperty]);

  useEffect(() => {
    if (selectedMandateTier) {
      setNotes(
        `Interested in ${selectedMandateTier.name} (${selectedMandateTier.feeLabel} · ${selectedMandateTier.mode === "buy" ? "Acquisition" : "Leasing"} Mandate). Please share next steps.`
      );
      setSubmittedDocket(null);
    }
  }, [selectedMandateTier]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.replace(/[^0-9]/g, "").length < 10) {
      setError("Please enter a valid 10-digit Indian mobile or WhatsApp number.");
      return;
    }
    setError("");
    const code = `VF-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedDocket(code);
    onNotify(
      `Private Brief Registered (${code})`,
      `${siteConfig.brand.principalName} will respond within 2 business hours with vetted floorplans.`
    );
  };

  const whatsappSummary = [
    `Hello ${siteConfig.brand.principalName}, I registered enquiry ${submittedDocket ?? "brief"}:`,
    `• Name: ${fullName || "Prospective Client"}`,
    `• Phone: ${phone || "Not specified"}`,
    `• Preferred Locality: ${locality}`,
    `• Budget: ${budget}`,
    `• Format: ${visitMode}`,
    selectedProperty
      ? `• Mandate: ${selectedProperty.title} (${selectedProperty.mandateCode})`
      : null,
    selectedMandateTier
      ? `• Advisory Structure: ${selectedMandateTier.name} (${selectedMandateTier.feeLabel})`
      : null,
    notes ? `• Notes: ${notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"
    >
      <Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Private Enquiry Form */}
          <BentoTile className="p-6 sm:p-8 lg:col-span-7">
            <p className="text-sm font-semibold text-copper">
              Private Consultation Desk
            </p>
            <h2
              id="enquiry-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              {formCfg.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {formCfg.subheading}
            </p>

            {(selectedProperty || selectedMandateTier) && (
              <div className="mt-5 flex flex-col gap-2">
                {selectedProperty && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-copper/40 bg-copper/10 px-4 py-2.5 text-xs">
                    <span className="text-ink">
                      Selected Property:{" "}
                      <strong className="text-copper">
                        {selectedProperty.mandateCode}
                      </strong>{" "}
                      — {selectedProperty.title}
                    </span>
                    <button
                      type="button"
                      onClick={onClearProperty}
                      className="text-xs font-medium text-muted hover:text-ink"
                    >
                      Clear
                    </button>
                  </div>
                )}
                {selectedMandateTier && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-copper/40 bg-copper/10 px-4 py-2.5 text-xs">
                    <span className="text-ink">
                      Selected Advisory Structure:{" "}
                      <strong className="text-copper">
                        {selectedMandateTier.name}
                      </strong>{" "}
                      ({selectedMandateTier.feeLabel})
                    </span>
                    <button
                      type="button"
                      onClick={onClearMandateTier}
                      className="text-xs font-medium text-muted hover:text-ink"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>
            )}

            {submittedDocket ? (
              <div
                role="status"
                className="mt-6 rounded-2xl border border-copper/45 bg-copper/10 p-6 sm:p-8"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-copper" />
                  <div>
                    <p className="text-xs font-semibold text-copper tabular-nums">
                      Docket Registered · {submittedDocket}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-ink">
                      Thank you, {fullName}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Your viewing brief for <strong className="text-ink">{locality}</strong>{" "}
                      ({visitMode}) has been logged for {siteConfig.brand.principalName}.
                      Dispatch directly on WhatsApp for priority scheduling.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(whatsappSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-copper px-5 py-2.5 text-sm font-semibold text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Dispatch via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedDocket(null)}
                        className="rounded-xl border border-hairline bg-surface px-5 py-2.5 text-sm font-semibold text-ink"
                      >
                        Submit Another Brief
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-copper/50 bg-copper/10 px-4 py-2.5 text-sm font-medium text-copper"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block text-xs font-semibold text-muted"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Ananya Deshmukh"
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-copper focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-phone"
                      className="block text-xs font-semibold text-muted"
                    >
                      Mobile / WhatsApp (+91) *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 00000"
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-copper focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="enq-email"
                      className="block text-xs font-semibold text-muted"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ananya@domain.in"
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-copper focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-locality"
                      className="block text-xs font-semibold text-muted"
                    >
                      Preferred Micro-Market
                    </label>
                    <select
                      id="enq-locality"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-3.5 py-3 text-sm text-ink focus:border-copper focus:outline-none"
                    >
                      {formCfg.localities.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="enq-budget"
                      className="block text-xs font-semibold text-muted"
                    >
                      Target Budget
                    </label>
                    <select
                      id="enq-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-3.5 py-3 text-sm text-ink focus:border-copper focus:outline-none"
                    >
                      {formCfg.budgetBrackets.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-muted">
                    Consultation Format
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {formCfg.visitModes.map((modeOption) => (
                      <button
                        key={modeOption}
                        type="button"
                        onClick={() => setVisitMode(modeOption)}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          visitMode === modeOption
                            ? "border-copper bg-copper/15 text-copper"
                            : "border-hairline bg-elevated text-muted hover:text-ink"
                        }`}
                      >
                        {modeOption}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enq-notes"
                    className="block text-xs font-semibold text-muted"
                  >
                    Brief &amp; Requirements
                  </label>
                  <textarea
                    id="enq-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred BHK layout, sea-view orientation, possession timeline, or Vastu preferences..."
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-copper focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-copper px-6 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <Send className="h-4 w-4" />
                    <span>{formCfg.submitLabel}</span>
                  </button>
                  <span className="text-xs text-muted">
                    Direct principal advisory · Zero spam guarantee
                  </span>
                </div>
              </form>
            )}
          </BentoTile>

          {/* Office Studio & Google Maps Embed */}
          <BentoTile className="flex flex-col justify-between overflow-hidden lg:col-span-5">
            <div className="flex h-full flex-col justify-between">
              <div className="p-6 sm:p-7">
                <div className="overflow-hidden rounded-xl border border-hairline">
                  <img
                    src={siteConfig.brand.studioImage}
                    alt={siteConfig.brand.studioImageAlt}
                    className="h-44 w-full object-cover"
                  />
                </div>

                <div className="mt-5 space-y-3 text-sm">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {siteConfig.brand.legalName}
                  </h3>
                  <p className="flex items-start gap-2.5 text-muted">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    <span>{siteConfig.contact.officeAddress}</span>
                  </p>
                  <p className="flex items-start gap-2.5 text-muted">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    <span>{siteConfig.contact.officeHours}</span>
                  </p>
                  <div className="flex flex-wrap gap-4 pt-1 text-sm font-medium text-ink">
                    <a
                      href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 hover:text-copper tabular-nums"
                    >
                      <Phone className="h-4 w-4 text-copper" />
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-copper"
                    >
                      <Mail className="h-4 w-4 text-copper" />
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="border-t border-hairline bg-elevated/40 p-4 sm:p-5">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted">
                    Worli Advisory Studio Map
                  </span>
                  <a
                    href={siteConfig.contact.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-copper hover:underline"
                  >
                    Open in Maps <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div className="overflow-hidden rounded-xl border border-hairline">
                  <iframe
                    title={`${siteConfig.brand.name} Office Location Map`}
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-56 w-full border-0"
                  />
                </div>
              </div>
            </div>
          </BentoTile>
        </div>
      </Reveal>
    </section>
  );
}
