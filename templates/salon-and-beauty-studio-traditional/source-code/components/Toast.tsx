"use client";

import React, { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

export interface ToastState {
  id: number;
  title: string;
  description?: string;
}

interface ToastProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      onDismiss();
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 z-50 max-w-sm w-[calc(100%-2rem)] rounded-2xl bg-ink text-canvas shadow-2xl px-5 py-4 flex items-start gap-3.5 transition-all duration-300"
    >
      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
      <div className="flex-1 min-w-0">
        <p className="font-display text-base font-semibold leading-snug">
          {toast.title}
        </p>
        {toast.description && (
          <p className="mt-1 text-sm text-canvas/80 leading-relaxed">
            {toast.description}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="p-1 rounded-full text-canvas/70 hover:text-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
