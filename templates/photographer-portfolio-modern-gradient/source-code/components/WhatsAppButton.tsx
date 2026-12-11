import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";

export function WhatsAppButton() {
  const { whatsappNumber, whatsappDefaultMessage } = siteConfig.contact;
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappDefaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with studio"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-gradient-to-r from-gallery-indigo via-gallery-violet to-gallery-amber px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp Studio</span>
    </a>
  );
}
