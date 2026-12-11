"use client";

import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatInr } from "@/lib/format";

export function GiftVoucherSection() {
  const { giftVoucher } = siteConfig;
  const [selectedAmount, setSelectedAmount] = useState<number>(
    giftVoucher.amountsInr[1] ?? giftVoucher.amountsInr[0] ?? 5000
  );
  const [selectedOccasion, setSelectedOccasion] = useState<string>(
    giftVoucher.occasions[0] ?? "Birthday"
  );
  const [recipientName, setRecipientName] = useState<string>("");
  const [personalNote, setPersonalNote] = useState<string>("");

  const displayRecipient =
    recipientName.trim() || giftVoucher.defaultRecipientPlaceholder;
  const displayNote =
    personalNote.trim() || giftVoucher.defaultMessagePlaceholder;

  const whatsappMessage = [
    giftVoucher.whatsappPrefix,
    `Amount: ${formatInr(selectedAmount)}`,
    `Occasion: ${selectedOccasion}`,
    `Recipient: ${displayRecipient}`,
    `Note: ${displayNote}`,
  ].join("\n");

  return (
    <section
      id="gift-vouchers"
      className="relative overflow-hidden border-b hairline aurora-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="glass-card rounded-[2rem] p-5 shadow-xl sm:rounded-[2.5rem] sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Stationery Form */}
            <div className="min-w-0 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
                04 / {giftVoucher.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl">
                {giftVoucher.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {giftVoucher.description}
              </p>

              {/* Denomination Selector */}
              <div className="mt-7">
                <span className="block font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">
                  Select Value (INR)
                </span>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {giftVoucher.amountsInr.map((amount) => {
                    const active = selectedAmount === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setSelectedAmount(amount)}
                        className={`rounded-2xl py-3 font-mono text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                          active
                            ? "btn-terracotta font-semibold shadow-md"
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
                <span className="block font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">
                  Occasion
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {giftVoucher.occasions.map((occ) => {
                    const active = selectedOccasion === occ;
                    return (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setSelectedOccasion(occ)}
                        className={`rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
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

              {/* Recipient & Message (Dark/Light Harmonized Fields) */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="voucher-recipient"
                    className="block font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]"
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
                    className="block font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]"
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

              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-terracotta mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] shadow-lg transition hover:scale-[1.01] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] sm:w-auto"
              >
                <span>{giftVoucher.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Shimmering Mineral-Pigment Privilege Card */}
            <div className="min-w-0 lg:col-span-6">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/20 bg-gradient-to-br from-[#351B16] via-[#8F432C] to-[#C87E5B] p-6 text-[#FFFDF9] shadow-2xl sm:rounded-[2rem] sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[#FFE2CE]/25 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#2B1410]/45 blur-3xl"
                />

                <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-white/25 pb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-white">
                    {giftVoucher.cardBrandLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-white backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {selectedOccasion}
                  </span>
                </div>

                <div className="relative mt-8 sm:mt-9">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/90">
                    Presented To
                  </p>
                  <p className="mt-2 break-words font-serif text-3xl italic tracking-tight sm:text-5xl">
                    {displayRecipient}
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/95">
                    &ldquo;{displayNote}&rdquo;
                  </p>
                </div>

                <div className="relative mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-white/25 pt-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/90">
                      Sanctuary Credit
                    </p>
                    <p className="mt-1 font-serif text-3xl font-normal sm:text-4xl">
                      {formatInr(selectedAmount)}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-white">
                      NO. PM-2026-IND
                    </p>
                    <p className="mt-1 max-w-[14rem] text-xs leading-snug text-white/90">
                      {giftVoucher.cardTagline}
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center font-mono text-xs tracking-[0.06em] text-[var(--color-muted)]">
                {giftVoucher.validityNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
