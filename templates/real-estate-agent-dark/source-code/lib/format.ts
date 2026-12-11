import { siteConfig } from "@/site.config";

/**
 * Formats a value in INR Lakhs into human-readable Crores or Lakhs.
 * Example: 2450 -> "₹24.50 Cr", 85 -> "₹85 L"
 */
export function formatLakhs(lakhs: number): string {
  if (lakhs >= 100) {
    const cr = lakhs / 100;
    return `₹${cr.toFixed(2)} Cr`;
  }
  return `₹${Math.round(lakhs).toLocaleString("en-IN")} L`;
}

/**
 * Formats an exact rupee amount using the Indian numbering system (lakhs/crores commas).
 */
export function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

/**
 * Computes monthly EMI, total interest, and total payable amount for an INR principal.
 */
export function calculateEmiBreakdown(
  principalInr: number,
  annualRatePct: number,
  tenureYears: number
) {
  const months = Math.max(1, Math.round(tenureYears * 12));
  const monthlyRate = annualRatePct / 12 / 100;

  if (principalInr <= 0) {
    return { emi: 0, totalInterest: 0, totalPayable: 0 };
  }

  if (monthlyRate <= 0) {
    const emi = principalInr / months;
    return {
      emi,
      totalInterest: 0,
      totalPayable: principalInr,
    };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (principalInr * monthlyRate * factor) / (factor - 1);
  const totalPayable = emi * months;
  const totalInterest = Math.max(0, totalPayable - principalInr);

  return { emi, totalInterest, totalPayable };
}

/**
 * Builds a wa.me deep link using the central phone number in site.config.ts.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.whatsapp.phoneNumber.replace(/[^0-9]/g, "");
  const text = encodeURIComponent(
    customMessage ?? siteConfig.whatsapp.defaultMessage
  );
  return `https://wa.me/${digits}?text=${text}`;
}
