"use client";

import React from "react";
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
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-4 right-4 z-50 mx-auto max-w-md sm:left-6 sm:right-auto"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-copper/45 bg-surface p-4 shadow-2xl">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-bold text-ink">{toast.title}</p>
          {toast.description && (
            <p className="mt-1 text-xs leading-relaxed text-muted">{toast.description}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
