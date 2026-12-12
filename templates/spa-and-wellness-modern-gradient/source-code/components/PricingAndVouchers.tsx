"use client";

import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatInr } from "@/lib/format";
import { useEnquiry, type GuestMode } from "./EnquiryProvider";
import { Reveal } from "./Reveal";

export function PricingAndVouchers() {
  const { packages, giftVoucher } = siteConfig;
  const { prefillAndScroll } = useEnquiry();

  const [packageGuestMode, setPackageGuestMode] = useState<GuestMode>("solo");
  const [activeId, setActiveId] = useState<string>(
    packages.items.find((p) => p.featured)?.id ?? packages.items[0]?.id ?? ""
  );

  const [voucherGuestMode, setVoucherGuestMode] = useState<GuestMode>("solo");
  const [selectedAmount, setSelectedAmount] = useState<number>(
    giftVoucher.amountsInr[1] ?? giftVoucher.amountsInr[0] ?? 5000
  );
  const [selectedOccasion, setSelectedOccasion] = useState<string>(
    giftVoucher.occasions[0] ?? "Birthday"
  );
  const [recipientName, setRecipientName] = useState<string>("");
  const [personalNote, setPersonalNote] = useState<string>("");

  const activePackage =
    packages.items.find((p) => p.id === activeId) ?? packages.items[0];

  if (!activePackage) return null;

  const activePrice =
    packageGuestMode === "couple"
      ? activePackage.couplePriceInr
      : activePackage.soloPriceInr;
  const activeOriginalPrice =
    packageGuestMode === "couple"
      ? activePackage.coupleOriginalPriceInr
      : activePackage.soloOriginalPriceInr;
  const activeSavings = activeOriginalPrice - activePrice;

  const packageWhatsappMsg = `Namaste! I would like to reserve the "${activePackage.name}" (${packageGuestMode === "couple" ? "Couple Suite" : "Solo Guest"}, ${activePackage.duration}, ${formatInr(activePrice)}).`;

  const displayRecipient =
    recipientName.trim() || giftVoucher.defaultRecipientPlaceholder;
  const displayNote =
    personalNote.trim() || giftVoucher.defaultMessagePlaceholder;
  const voucherModeLabel =
    voucherGuestMode === "couple"
      ? giftVoucher.coupleModeLabel
      : giftVoucher.soloModeLabel;

  const voucherWhatsappMsg = [
    giftVoucher.whatsappPrefix,
    `Mode: ${voucherModeLabel}`,
    `Amount: ${formatInr(selectedAmount)}`,
    `Occasion: ${selectedOccasion}`,
    `Recipient: ${displayRecipient}`,
    `Note: ${displayNote}`,
  ].join("\n");

  const handlePrefillPackage = () => {
    prefillAndScroll({
      enquiryType: "package",
      guestMode: packageGuestMode,
      selectionName: `${activePackage.name} (${activePackage.duration} · ${formatInr(activePrice)})`,
      notes: `Package: ${activePackage.name} for ${packageGuestMode === "couple" ? "2 guests (Couple Suite)" : "1 guest (Solo)"}.`,
    });
  };

  const handlePrefillVoucher = () => {
    prefillAndScroll({
      enquiryType: "voucher",
      guestMode: voucherGuestMode,
      selectionName: `${formatInr(selectedAmount)} Gift Voucher (${selectedOccasion})`,
      notes: `Recipient: ${displayRecipient}. Blessing: "${displayNote}".`,
    });
  };

  return (
    <section
      id="packages"
      className="relative overflow-hidden border-b hairline bg-[var(--color-surface-alt)] aurora-canvas py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Part A: Day-Ritual Packages with Solo / Couple Toggle */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                05 · {packages.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-[3.5rem]">
                {packages.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
                {packages.subtitle}
              </p>
            </div>

            <div
              role="group"
              aria-label="Package guest mode"
              className="glass-card inline-flex self-start rounded-full p-1.5 lg:self-auto"
            >
              <button
                type="button"
                aria-pressed={packageGuestMode === "solo"}
                onClick={() => setPackageGuestMode("solo")}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                  packageGuestMode === "solo"
                    ? "btn-terracotta shadow-sm"
                    : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                }`}
              >
                {packages.soloLabel}
              </button>
              <button
                type="button"
                aria-pressed={packageGuestMode === "couple"}
                onClick={() => setPackageGuestMode("couple")}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                  packageGuestMode === "couple"
                    ? "btn-terracotta shadow-sm"
                    : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                }`}
              >
                {packages.coupleLabel}
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-3.5 lg:col-span-7">
            {packages.items.map((pkg, idx) => {
              const isSelected = pkg.id === activePackage.id;
              const price =
                packageGuestMode === "couple"
                  ? pkg.couplePriceInr
                  : pkg.soloPriceInr;
              const origPrice =
                packageGuestMode === "couple"
                  ? pkg.coupleOriginalPriceInr
                  : pkg.soloOriginalPriceInr;
              const savings = origPrice - price;

              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setActiveId(pkg.id)}
                  aria-pressed={isSelected}
                  className={`flex w-full flex-col gap-3 rounded-3xl p-6 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] sm:flex-row sm:items-center sm:justify-between sm:p-7 ${
                    isSelected
                      ? "glass-card shadow-lg ring-1 ring-[var(--color-primary)]"
                      : "border hairline bg-[var(--color-surface)] hover:border-[var(--color-primary)]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium uppercase tracking-[0.1em]">
                      <span className="font-semibold text-[var(--color-accent)]">
                        0{idx + 1}
                      </span>
                      <span className="text-[var(--color-muted)]">
                        {pkg.duration}
                      </span>
                      {pkg.badge && (
                        <span className="badge-soft-primary rounded-full px-3 py-0.5 text-xs font-semibold normal-case tracking-normal">
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <h3
                      className={`mt-2 font-serif text-2xl transition sm:text-3xl ${
                        isSelected
                          ? "italic text-[var(--color-primary)]"
                          : "text-[var(--color-text)]"
                      }`}
                    >
                      {pkg.name}
                    </h3>
                  </div>

                  <div className="flex items-baseline gap-3 sm:shrink-0 sm:flex-col sm:items-end sm:gap-1">
                    <span className="text-xl font-semibold text-[var(--color-text)]">
                      {formatInr(price)}
                    </span>
                    <span className="text-xs text-[var(--color-muted)]">
                      <span className="line-through">
                        {formatInr(origPrice)}
                      </span>
                      {savings > 0 && (
                        <span className="ml-2 font-semibold text-[var(--color-accent)]">
                          Save {formatInr(savings)}
                        </span>
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <aside className="glass-card min-w-0 rounded-[2rem] p-6 shadow-xl sm:p-9 lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-center justify-between border-b hairline pb-4 text-xs font-semibold uppercase tracking-[0.14em]">
              <span className="text-[var(--color-accent)]">
                {packageGuestMode === "couple"
                  ? packages.coupleLabel
                  : packages.soloLabel}
              </span>
              <span className="text-[var(--color-muted)]">
                {activePackage.duration}
              </span>
            </div>

            <h3 className="mt-5 font-serif text-3xl font-normal text-[var(--color-text)] sm:text-4xl">
              {activePackage.name}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
              {activePackage.description}
            </p>

            <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y hairline py-4">
              <span className="font-serif text-3xl text-[var(--color-text)] sm:text-4xl">
                {formatInr(activePrice)}
              </span>
              <span className="text-sm text-[var(--color-muted)] line-through">
                {formatInr(activeOriginalPrice)}
              </span>
              {activeSavings > 0 && (
                <span className="badge-soft-primary ml-auto rounded-full px-3.5 py-1 text-xs font-semibold">
                  Save {formatInr(activeSavings)}
                </span>
              )}
            </div>

            <ol className="mt-5 space-y-3">
              {activePackage.includes.map((inc, idx) => (
                <li
                  key={inc}
                  className="flex items-baseline gap-3 text-sm text-[var(--color-text)] sm:text-base"
                >
                  <span className="text-xs font-semibold text-[var(--color-accent)]">
                    0{idx + 1}
                  </span>
                  <span>{inc}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={handlePrefillPackage}
                className="btn-terracotta inline-flex w-full items-center justify-between rounded-full px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] shadow-md transition hover:scale-[1.01] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                <span>{packages.bookCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(packageWhatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill-muted inline-flex w-full items-center justify-between rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text)] transition hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                <span>{packages.whatsappCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>

        {/* Part B: Interactive Gift Voucher Builder */}
        <div
          id="gift-vouchers"
          className="mt-16 scroll-mt-24 rounded-[2.25rem] glass-card p-6 shadow-xl sm:mt-20 sm:p-10 lg:p-14"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                {giftVoucher.eyebrow}
              </p>
              <h3 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl">
                {giftVoucher.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
                {giftVoucher.description}
              </p>

              {/* Solo / Couple Mode */}
              <div className="mt-6">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                  Experience Tier
                </span>
                <div
                  role="group"
                  aria-label="Voucher guest mode"
                  className="mt-2.5 inline-flex rounded-full border hairline bg-[var(--color-surface)] p-1"
                >
                  <button
                    type="button"
                    aria-pressed={voucherGuestMode === "solo"}
                    onClick={() => setVoucherGuestMode("solo")}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                      voucherGuestMode === "solo"
                        ? "btn-terracotta shadow-sm"
                        : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                    }`}
                  >
                    {giftVoucher.soloModeLabel}
                  </button>
                  <button
                    type="button"
                    aria-pressed={voucherGuestMode === "couple"}
                    onClick={() => setVoucherGuestMode("couple")}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                      voucherGuestMode === "couple"
                        ? "btn-terracotta shadow-sm"
                        : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                    }`}
                  >
                    {giftVoucher.coupleModeLabel}
                  </button>
                </div>
              </div>

              {/* Denomination Selector */}
              <div className="mt-6">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                  Select Value (INR)
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {giftVoucher.amountsInr.map((amount) => {
                    const active = selectedAmount === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedAmount(amount)}
                        className={`rounded-2xl py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                          active
                            ? "btn-terracotta shadow-md"
                            : "glass-pill-muted text-[var(--color-text)] hover:border-[var(--color-primary)]"
                        }`}
                      >
                        {formatInr(amount)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Occasion Pills */}
              <div className="mt-6">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                  Occasion
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {giftVoucher.occasions.map((occ) => {
                    const active = selectedOccasion === occ;
                    return (
                      <button
                        key={occ}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedOccasion(occ)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                          active
                            ? "bg-[var(--color-text)] text-[var(--color-surface)]"
                            : "glass-pill-muted text-[var(--color-muted)] hover:text-[var(--color-text)]"
                        }`}
                      >
                        {occ}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Recipient & Message */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="voucher-recipient"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
                  >
                    Recipient Name
                  </label>
                  <input
                    id="voucher-recipient"
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder={giftVoucher.defaultRecipientPlaceholder}
                    className="editorial-input mt-2 w-full rounded-2xl px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="voucher-note"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
                  >
                    Personal Blessing
                  </label>
                  <input
                    id="voucher-note"
                    type="text"
                    value={personalNote}
                    onChange={(e) => setPersonalNote(e.target.value)}
                    placeholder={giftVoucher.defaultMessagePlaceholder}
                    className="editorial-input mt-2 w-full rounded-2xl px-4 py-3 text-sm"
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handlePrefillVoucher}
                  className="btn-terracotta inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] shadow-lg transition hover:scale-[1.01] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  <span>{giftVoucher.prefillCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={buildWhatsAppUrl(voucherWhatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill-muted inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text)] transition hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  <span>{giftVoucher.whatsappCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Live Shimmering Privilege Card Preview */}
            <div className="min-w-0 lg:col-span-6">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#351B16] via-[#8F432C] to-[#B4533C] p-6 text-[#FFFDF9] shadow-2xl sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[#FFE2CE]/25 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#2B1410]/45 blur-3xl"
                />

                <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-white/25 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                    {giftVoucher.cardBrandLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {selectedOccasion} · {voucherModeLabel}
                  </span>
                </div>

                <div className="relative mt-8 sm:mt-9">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/85">
                    Presented To
                  </p>
                  <p className="mt-2 break-words font-serif text-3xl italic tracking-tight sm:text-5xl">
                    {displayRecipient}
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/95 sm:text-base">
                    &ldquo;{displayNote}&rdquo;
                  </p>
                </div>

                <div className="relative mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-white/25 pt-5">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/85">
                      Sanctuary Credit
                    </p>
                    <p className="mt-1 font-serif text-3xl font-normal sm:text-4xl">
                      {formatInr(selectedAmount)}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                      {voucherModeLabel}
                    </p>
                    <p className="mt-1 max-w-[14rem] text-xs leading-snug text-white/90">
                      {giftVoucher.cardTagline}
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center text-xs tracking-[0.04em] text-[var(--color-muted)]">
                {giftVoucher.validityNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
