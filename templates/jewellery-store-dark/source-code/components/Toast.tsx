"use client";

import { CheckCircle2, X } from "lucide-react";

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 sm:left-6 sm:translate-x-0"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-brass/40 bg-atelier p-4 shadow-2xl backdrop-blur-md">
        <CheckCircle2
          className="mt-0.5 h-5 w-5 shrink-0 text-brass"
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ivory">{toast.title}</p>
          {toast.description && (
            <p className="mt-1 text-sm leading-relaxed text-ash">
              {toast.description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ash transition-colors hover:bg-onyx hover:text-ivory"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
