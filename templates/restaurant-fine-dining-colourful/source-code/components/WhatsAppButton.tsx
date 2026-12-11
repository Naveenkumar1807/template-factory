import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";

export default function WhatsAppButton() {
  const { whatsapp } = siteConfig.contact;
  const href = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
    whatsapp.defaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.buttonLabel}
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2.5 border border-white/20 bg-jade px-4 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">{whatsapp.buttonLabel}</span>
    </a>
  );
}
