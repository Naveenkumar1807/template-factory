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
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-hairline bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Strip */}
        <div className="relative h-56 w-full sm:h-72">
          <img
            src={property.image}
            alt={property.imageAlt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D12] via-[#0A0D12]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close property dossier"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-black/60 text-white transition-colors hover:border-copper"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#E07A48]">
                {property.mandateCode} · {property.category}
              </span>
              <h3
                id="dossier-modal-title"
                className="mt-1 font-display text-2xl font-bold text-[#EDF2F7]"
              >
                {property.title}
              </h3>
            </div>
            <span className="rounded-md bg-[#0A0D12]/90 px-3 py-1.5 font-mono text-lg font-bold text-[#EDF2F7] border border-white/15">
              {formatLakhs(property.priceLakhs)}
            </span>
          </div>
        </div>

        <div className="space-y-6 p-6">
          <p className="text-sm leading-relaxed text-muted">{property.summary}</p>

          {/* Architectural Spec Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-hairline bg-elevated/60 p-3">
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-muted">
                <MapPin className="h-3 w-3 text-copper" /> Locality
              </span>
              <span className="mt-1 block text-xs font-semibold text-ink">
                {property.locality}
              </span>
            </div>
            <div className="rounded-lg border border-hairline bg-elevated/60 p-3">
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-muted">
                <Building2 className="h-3 w-3 text-copper" /> RERA Carpet
              </span>
              <span className="mt-1 block font-mono text-xs font-semibold text-ink">
                {property.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft (₹
                {ratePerSqFt.toLocaleString("en-IN")}/sq.ft)
              </span>
            </div>
            <div className="rounded-lg border border-hairline bg-elevated/60 p-3">
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-muted">
                <Compass className="h-3 w-3 text-copper" /> Facing / Floor
              </span>
              <span className="mt-1 block text-xs font-semibold text-ink">
                {property.facing}
              </span>
            </div>
            <div className="rounded-lg border border-hairline bg-elevated/60 p-3">
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-muted">
                <FileCheck2 className="h-3 w-3 text-verdigris" /> MahaRERA ID
              </span>
              <span className="mt-1 block font-mono text-xs font-semibold text-ink">
                {property.reraId}
              </span>
            </div>
            <div className="rounded-lg border border-hairline bg-elevated/60 p-3">
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-muted">
                <Car className="h-3 w-3 text-verdigris" /> Parking
              </span>
              <span className="mt-1 block text-xs font-semibold text-ink">
                {property.parking}
              </span>
            </div>
            <div className="rounded-lg border border-hairline bg-elevated/60 p-3">
              <span className="block font-mono text-[10px] uppercase text-muted">
                Possession
              </span>
              <span className="mt-1 block font-mono text-xs font-semibold text-verdigris">
                {property.possession}
              </span>
            </div>
          </div>

          {/* Highlights & Amenities */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                Due Diligence Highlights
              </h4>
              <ul className="mt-2.5 space-y-2">
                {property.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-ink">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-verdigris" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                Residence Amenities
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {property.amenities.map((a) => (
                  <span
                    key={a}
                    className="rounded-md border border-hairline bg-elevated px-2.5 py-1 text-xs text-ink"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPrefillEmi(property);
                }}
                className="inline-flex items-center gap-2 rounded-md border border-hairline bg-elevated px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-copper"
              >
                <Calculator className="h-3.5 w-3.5 text-verdigris" />
                <span>Calculate EMI for {formatLakhs(property.priceLakhs)}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestTour(property);
                }}
                className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-copper"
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
              className="inline-flex items-center gap-2 rounded-md bg-copper px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
