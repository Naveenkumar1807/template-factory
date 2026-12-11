"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Calculator,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import {
  PropertyCategory,
  PropertyConfigType,
  PropertyListing,
  siteConfig,
} from "@/site.config";
import { formatLakhs } from "@/lib/format";
import { BentoTile } from "./BentoTile";

const CATEGORIES: PropertyCategory[] = [
  "All",
  "Sea-View Residences",
  "Penthouses",
  "Alibaug Villas",
  "BKC Commercial",
];

const CONFIGS: PropertyConfigType[] = [
  "All",
  "2 BHK",
  "3 BHK",
  "4 BHK+",
  "Villa / Plot",
  "Grade-A Floor",
];

type BudgetRange = "all" | "under-10" | "10-to-18" | "above-18";
type SortOption = "featured" | "price-asc" | "price-desc" | "area-desc";

interface PropertyShowcaseProps {
  selectedCategory: PropertyCategory;
  onCategoryChange: (cat: PropertyCategory) => void;
  onSelectMandate: (property: PropertyListing) => void;
  onPrefillEmi: (property: PropertyListing) => void;
  onRequestTour: (property: PropertyListing) => void;
}

export function PropertyShowcase({
  selectedCategory,
  onCategoryChange,
  onSelectMandate,
  onPrefillEmi,
  onRequestTour,
}: PropertyShowcaseProps) {
  const [selectedConfig, setSelectedConfig] = useState<PropertyConfigType>("All");
  const [budgetRange, setBudgetRange] = useState<BudgetRange>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = siteConfig.properties.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (selectedConfig !== "All" && item.configuration !== selectedConfig) {
        return false;
      }
      if (budgetRange === "under-10" && item.priceLakhs >= 1000) return false;
      if (
        budgetRange === "10-to-18" &&
        (item.priceLakhs < 1000 || item.priceLakhs > 1800)
      ) {
        return false;
      }
      if (budgetRange === "above-18" && item.priceLakhs <= 1800) return false;

      if (q) {
        const hay =
          `${item.title} ${item.locality} ${item.mandateCode} ${item.reraId} ${item.configuration}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.priceLakhs - b.priceLakhs;
      if (sortBy === "price-desc") return b.priceLakhs - a.priceLakhs;
      if (sortBy === "area-desc") return b.carpetAreaSqFt - a.carpetAreaSqFt;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedCategory, selectedConfig, budgetRange, sortBy, query]);

  const resetFilters = () => {
    onCategoryChange("All");
    setSelectedConfig("All");
    setBudgetRange("all");
    setSortBy("featured");
    setQuery("");
  };

  return (
    <section
      id="mandates"
      aria-labelledby="mandates-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
            01 · Active Inventory Ledger
          </span>
          <h2
            id="mandates-heading"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Curated Property Mandates
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted">
          Filter by micro-market category, BHK layout, or budget bracket. Every listing
          displays RERA carpet area and links directly to the EMI workbench.
        </p>
      </div>

      {/* Filter Control Bento Strip */}
      <div className="mt-6 space-y-4 rounded-xl border border-hairline bg-surface p-4 sm:p-5">
        {/* Category Tabs + Search */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Property categories">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-copper text-white"
                      : "border border-hairline bg-elevated text-muted hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Worli, Bandra, RERA ID..."
              aria-label="Search property mandates"
              className="w-full rounded-md border border-hairline bg-canvas py-2 pl-9 pr-3 text-xs text-ink placeholder:text-muted focus:border-copper focus:outline-none"
            />
          </div>
        </div>

        {/* Configuration Pills + Budget & Sort */}
        <div className="flex flex-col gap-3 border-t border-hairline pt-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 font-mono text-[11px] uppercase text-muted">
              <SlidersHorizontal className="h-3 w-3" /> Config:
            </span>
            {CONFIGS.map((cfg) => (
              <button
                key={cfg}
                type="button"
                onClick={() => setSelectedConfig(cfg)}
                className={`rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  selectedConfig === cfg
                    ? "bg-verdigris text-white"
                    : "bg-elevated text-muted hover:text-ink"
                }`}
              >
                {cfg}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by budget"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value as BudgetRange)}
              className="rounded-md border border-hairline bg-canvas px-3 py-1.5 font-mono text-xs text-ink focus:border-copper focus:outline-none"
            >
              <option value="all">Budget: All Brackets</option>
              <option value="under-10">Under ₹10 Cr</option>
              <option value="10-to-18">₹10 Cr – ₹18 Cr</option>
              <option value="above-18">₹18 Cr+</option>
            </select>

            <select
              aria-label="Sort property listings"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-md border border-hairline bg-canvas px-3 py-1.5 font-mono text-xs text-ink focus:border-copper focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area-desc">Carpet Area: Largest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-4 flex items-center justify-between text-xs text-muted">
        <span className="font-mono">
          Showing {filtered.length} of {siteConfig.properties.length} vetted mandates
        </span>
        {(selectedCategory !== "All" ||
          selectedConfig !== "All" ||
          budgetRange !== "all" ||
          query) && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-copper hover:underline"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Asymmetric Bento Property Grid */}
      {filtered.length === 0 ? (
        <BentoTile className="mt-6 p-10 text-center">
          <p className="font-display text-lg font-bold text-ink">
            No mandates match that exact filter combination.
          </p>
          <p className="mt-1 text-sm text-muted">
            Clear filters or message our desk for off-market inventory in South Mumbai &amp; Bandra.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-md bg-copper px-4 py-2 text-xs font-semibold text-white"
          >
            Show All Mandates
          </button>
        </BentoTile>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property, idx) => {
            const isLeadSpread = idx === 0 && filtered.length >= 3;
            const ratePerSqFt = Math.round(
              (property.priceLakhs * 100000) / property.carpetAreaSqFt
            );

            return (
              <BentoTile
                key={property.id}
                className={isLeadSpread ? "md:col-span-2" : "col-span-1"}
              >
                <article
                  className={`flex h-full flex-col ${
                    isLeadSpread ? "lg:grid lg:grid-cols-12" : ""
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`relative overflow-hidden bg-elevated ${
                      isLeadSpread ? "lg:col-span-7 min-h-[240px]" : "h-56"
                    }`}
                  >
                    <img
                      src={property.image}
                      alt={property.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      <span className="rounded bg-[#0A0D12]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#EDF2F7] backdrop-blur-sm">
                        {property.mandateCode}
                      </span>
                      {property.badge && (
                        <span className="rounded bg-copper px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                          {property.badge}
                        </span>
                      )}
                    </div>
                    <span className="absolute bottom-3 left-3 rounded bg-[#0A0D12]/85 px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1] backdrop-blur-sm">
                      {property.configuration} · {property.possession}
                    </span>
                  </div>

                  {/* Details */}
                  <div
                    className={`flex flex-1 flex-col justify-between p-5 ${
                      isLeadSpread ? "lg:col-span-5 lg:p-6" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-copper">
                          <MapPin className="h-3.5 w-3.5" />
                          {property.locality}
                        </span>
                        <span className="font-mono text-[10px] text-muted">
                          {property.reraId}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink">
                        {property.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                        {property.summary}
                      </p>

                      {/* Architectural Data Matrix */}
                      <div className="mt-4 grid grid-cols-2 gap-2 border-y border-hairline py-3">
                        <div>
                          <span className="block font-mono text-[10px] uppercase text-muted">
                            Asking Price
                          </span>
                          <span className="font-mono text-lg font-bold text-ink">
                            {formatLakhs(property.priceLakhs)}
                          </span>
                        </div>
                        <div>
                          <span className="block font-mono text-[10px] uppercase text-muted">
                            RERA Carpet
                          </span>
                          <span className="font-mono text-sm font-semibold text-ink">
                            {property.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft
                          </span>
                          <span className="block font-mono text-[10px] text-muted">
                            ₹{ratePerSqFt.toLocaleString("en-IN")}/sq.ft
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-[11px] text-muted">
                        <strong className="font-semibold text-ink">Orientation:</strong>{" "}
                        {property.facing}
                      </p>
                    </div>

                    {/* Card Actions */}
                    <div className="mt-5 flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectMandate(property)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-elevated px-3 py-2 text-xs font-semibold text-ink border border-hairline transition-colors hover:border-copper"
                      >
                        <span>Dossier</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-copper" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onPrefillEmi(property)}
                        title="Pre-fill EMI calculator with this property price"
                        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-hairline bg-surface px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-verdigris"
                      >
                        <Calculator className="h-3.5 w-3.5 text-verdigris" />
                        <span>EMI</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRequestTour(property)}
                        className="inline-flex items-center justify-center rounded-md bg-copper px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </article>
              </BentoTile>
            );
          })}
        </div>
      )}
    </section>
  );
}
