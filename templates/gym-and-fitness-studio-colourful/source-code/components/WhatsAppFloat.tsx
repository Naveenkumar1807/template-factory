import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with PaceLab Athletic on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 border-2 border-ink bg-volt px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-voltInk shadow-[4px_4px_0px_0px_var(--color-ink)] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
    >
      <MessageCircle className="h-4 w-4 fill-current" />
      <span className="hidden sm:inline">WhatsApp Studio</span>
      <span className="sm:hidden">Chat</span>
    </a>
  );
}
