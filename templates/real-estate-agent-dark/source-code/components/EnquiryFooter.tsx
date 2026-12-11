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
import { PropertyListing, siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatLakhs } from "@/lib/format";
import { BentoTile } from "./BentoTile";

interface EnquiryFooterProps {
  selectedProperty: PropertyListing | null;
  onClearProperty: () => void;
}

export function EnquiryFooter({
  selectedProperty,
  onClearProperty,
}: EnquiryFooterProps) {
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
  };

  const whatsappSummary = [
    `Hello ${siteConfig.brand.principalName}, I just registered enquiry ${submittedDocket ?? "brief"}:`,
    `• Name: ${fullName || "Prospective Buyer"}`,
    `• Phone: ${phone || "Not specified"}`,
    `• Preferred Locality: ${locality}`,
    `• Budget: ${budget}`,
    `• Format: ${visitMode}`,
    selectedProperty
      ? `• Mandate: ${selectedProperty.title} (${selectedProperty.mandateCode})`
      : null,
    notes ? `• Notes: ${notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <footer
      id="enquiry"
      className="border-t border-hairline bg-surface/60 pt-12 pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Private Enquiry Form Bento Cell */}
          <BentoTile className="p-6 sm:p-8 lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
              05 · Private Consultation Desk
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {formCfg.heading}
            </h2>
            <p className="mt-2 text-sm text-muted">{formCfg.subheading}</p>

            {selectedProperty && (
              <div className="mt-4 flex items-center justify-between gap-2 rounded-md border border-copper/40 bg-copper/10 px-3.5 py-2 text-xs">
                <span className="text-ink">
                  Selected Mandate:{" "}
                  <strong className="font-mono text-copper">
                    {selectedProperty.mandateCode}
                  </strong>{" "}
                  — {selectedProperty.title}
                </span>
                <button
                  type="button"
                  onClick={onClearProperty}
                  className="font-mono text-[11px] text-muted hover:text-ink"
                >
                  Clear
                </button>
              </div>
            )}

            {submittedDocket ? (
              <div
                role="status"
                className="mt-6 rounded-lg border border-verdigris/50 bg-verdigris/10 p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-verdigris" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-verdigris">
                      Docket Registered · {submittedDocket}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-ink">
                      Thank you, {fullName}.
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Your viewing brief for <strong className="text-ink">{locality}</strong> ({visitMode}) has been logged for {siteConfig.brand.principalName}. You may also send this brief directly on WhatsApp for immediate scheduling.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(whatsappSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-copper px-4 py-2.5 text-xs font-semibold text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Dispatch via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedDocket(null)}
                        className="rounded-md border border-hairline bg-surface px-4 py-2.5 text-xs font-semibold text-ink"
                      >
                        Submit Another Brief
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {error && (
                  <p
                    role="alert"
                    className="rounded-md border border-copper/50 bg-copper/10 px-3.5 py-2 text-xs font-medium text-copper"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted"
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
                      className="mt-1.5 w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-copper focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-phone"
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted"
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
                      className="mt-1.5 w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-copper focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="enq-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ananya@domain.in"
                      className="mt-1.5 w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-copper focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-locality"
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted"
                    >
                      Preferred Micro-Market
                    </label>
                    <select
                      id="enq-locality"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-hairline bg-canvas px-3 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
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
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted"
                    >
                      Target Budget
                    </label>
                    <select
                      id="enq-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-hairline bg-canvas px-3 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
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
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                    Consultation Format
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {formCfg.visitModes.map((modeOption) => (
                      <button
                        key={modeOption}
                        type="button"
                        onClick={() => setVisitMode(modeOption)}
                        className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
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
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted"
                  >
                    Brief &amp; Requirements
                  </label>
                  <textarea
                    id="enq-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred BHK layout, sea-view orientation, possession timeline, or Vastu preferences..."
                    className="mt-1.5 w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-copper focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-copper px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <Send className="h-4 w-4" />
                    <span>{formCfg.submitLabel}</span>
                  </button>
                  <span className="font-mono text-[11px] text-muted">
                    Direct advisory · Zero spam guarantee
                  </span>
                </div>
              </form>
            )}
          </BentoTile>

          {/* Office & Google Maps Embed Bento Cell */}
          <BentoTile className="flex flex-col justify-between overflow-hidden lg:col-span-5">
            <div className="flex h-full flex-col justify-between">
              <div className="p-6">
                <div className="overflow-hidden rounded-lg border border-hairline">
                  <img
                    src={siteConfig.brand.studioImage}
                    alt={siteConfig.brand.studioImageAlt}
                    className="h-40 w-full object-cover"
                  />
                </div>

                <div className="mt-5 space-y-3 text-xs">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {siteConfig.brand.legalName}
                  </h3>
                  <p className="flex items-start gap-2 text-muted">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    <span>{siteConfig.contact.officeAddress}</span>
                  </p>
                  <p className="flex items-start gap-2 text-muted">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-verdigris" />
                    <span>{siteConfig.contact.officeHours}</span>
                  </p>
                  <div className="flex flex-wrap gap-4 pt-1 font-mono text-ink">
                    <a
                      href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 hover:text-copper"
                    >
                      <Phone className="h-3.5 w-3.5 text-copper" />
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-copper"
                    >
                      <Mail className="h-3.5 w-3.5 text-verdigris" />
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="border-t border-hairline bg-elevated/40 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    Worli Advisory Studio Map
                  </span>
                  <a
                    href={siteConfig.contact.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-copper hover:underline"
                  >
                    Open in Maps <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="overflow-hidden rounded-lg border border-hairline">
                  <iframe
                    title={`${siteConfig.brand.name} Office Location Map`}
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-52 w-full border-0"
                  />
                </div>
              </div>
            </div>
          </BentoTile>
        </div>

        {/* Bottom Legal & Quick Links */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-hairline pt-6 text-xs text-muted md:flex-row md:items-center">
          <div className="max-w-2xl space-y-1">
            <p>{siteConfig.footer.reraDisclaimer}</p>
            <p className="font-mono text-[11px] text-ink">
              {siteConfig.footer.copyright}
            </p>
          </div>
          <nav aria-label="Footer quick links" className="flex flex-wrap gap-4">
            {siteConfig.footer.quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium text-muted transition-colors hover:text-copper"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
