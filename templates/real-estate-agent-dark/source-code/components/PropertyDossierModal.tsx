"use client";

import React, { useEffect } from "react";
import {
  Building2,
  Calculator,
  Car,
  Check,
  Compass,
  FileCheck2,
  MapPin,
  MessageCircle,
  X,
} from "lucide-react";
import { PropertyListing } from "@/site.config";
import { buildWhatsAppUrl, formatLakhs } from "@/lib/format";

interface PropertyDossierModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onPrefillEmi: (property: PropertyListing) => void;
  onRequestTour: (property: PropertyListing) => void;
}

export function PropertyDossierModal({
  property,
  onClose,
  onPrefillEmi,
  onRequestTour,
}: PropertyDossierModalProps) {
  useEffect(() => {
    if (!property) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [property, onClose]);

  if (!property) return null;

  const ratePerSqFt = Math.round((property.priceLakhs * 100000) / property.carpetAreaSqFt);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-hairline bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Stage */}
        <div className="relative h-60 w-full sm:h-72">
          <img
            src={property.image}
            alt={property.imageAlt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D12] via-[#0A0D12]/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close property dossier"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/65 text-white transition-colors hover:border-copper"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-[#E07A48]">
                {property.mandateCode} · {property.category}
              </span>
              <h3
                id="dossier-modal-title"
                className="mt-1 font-display text-2xl font-bold text-[#EDF2F7] sm:text-3xl"
              >
                {property.title}
              </h3>
            </div>
            <span className="rounded-xl border border-white/15 bg-[#0A0D12]/90 px-3.5 py-2 font-display text-lg font-bold text-[#EDF2F7] tabular-nums">
              {formatLakhs(property.priceLakhs)}
            </span>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-base leading-relaxed text-muted">{property.summary}</p>

          {/* Architectural Spec Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-hairline bg-elevated/60 p-3.5">
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 text-copper" /> Locality
              </span>
              <span className="mt-1 block text-sm font-semibold text-ink">
                {property.locality}
              </span>
            </div>
            <div className="rounded-xl border border-hairline bg-elevated/60 p-3.5">
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <Building2 className="h-3.5 w-3.5 text-copper" /> RERA Carpet
              </span>
              <span className="mt-1 block text-sm font-semibold text-ink tabular-nums">
                {property.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft
              </span>
              <span className="block text-xs text-muted tabular-nums">
                ₹{ratePerSqFt.toLocaleString("en-IN")}/sq.ft
              </span>
            </div>
            <div className="rounded-xl border border-hairline bg-elevated/60 p-3.5">
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <Compass className="h-3.5 w-3.5 text-copper" /> Facing
              </span>
              <span className="mt-1 block text-sm font-semibold text-ink">
                {property.facing}
              </span>
            </div>
            <div className="rounded-xl border border-hairline bg-elevated/60 p-3.5">
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <FileCheck2 className="h-3.5 w-3.5 text-copper" /> MahaRERA ID
              </span>
              <span className="mt-1 block text-sm font-semibold text-ink tabular-nums">
                {property.reraId}
              </span>
            </div>
            <div className="rounded-xl border border-hairline bg-elevated/60 p-3.5">
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <Car className="h-3.5 w-3.5 text-copper" /> Parking
              </span>
              <span className="mt-1 block text-sm font-semibold text-ink">
                {property.parking}
              </span>
            </div>
            <div className="rounded-xl border border-hairline bg-elevated/60 p-3.5">
              <span className="block text-xs text-muted">Possession</span>
              <span className="mt-1 block text-sm font-semibold text-copper">
                {property.possession}
              </span>
            </div>
          </div>

          {/* Highlights & Amenities */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-ink">Due Diligence Highlights</h4>
              <ul className="mt-3 space-y-2.5">
                {property.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ink">Residence Amenities</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {property.amenities.map((a) => (
                  <span
                    key={a}
                    className="rounded-xl border border-hairline bg-elevated px-3 py-1.5 text-xs font-medium text-ink"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPrefillEmi(property);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-elevated px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-copper"
              >
                <Calculator className="h-4 w-4 text-copper" />
                <span>Calculate EMI for {formatLakhs(property.priceLakhs)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestTour(property);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-surface px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-copper"
              >
                <span>Schedule Site Visit</span>
              </button>
            </div>
            <a
              href={buildWhatsAppUrl(
                `Hello, I am interested in ${property.title} (${property.mandateCode}, ${formatLakhs(property.priceLakhs)}). Please share the floorplan dossier.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-copper px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
