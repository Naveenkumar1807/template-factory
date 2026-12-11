import { siteConfig } from "@/site.config";

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const message = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export interface BookingPayload {
  clientName: string;
  phone: string;
  service: string;
  stylist: string;
  date: string;
  timeSlot: string;
  notes?: string;
}

export function formatBookingMessage(payload: BookingPayload): string {
  const lines = [
    `Namaste ${siteConfig.brand.name} Atelier,`,
    "I would like to request an appointment:",
    `• Guest Name: ${payload.clientName || "Guest"}`,
    `• Contact: ${payload.phone || "Not specified"}`,
    `• Ritual / Service: ${payload.service}`,
    `• Preferred Artisan: ${payload.stylist}`,
    `• Preferred Date: ${payload.date || "Flexible"}`,
    `• Preferred Slot: ${payload.timeSlot}`,
  ];
  if (payload.notes?.trim()) {
    lines.push(`• Notes: ${payload.notes.trim()}`);
  }
  return lines.join("\n");
}
