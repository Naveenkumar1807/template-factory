"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type EnquiryType = "ritual" | "package" | "voucher";
export type GuestMode = "solo" | "couple";

export interface EnquiryPrefill {
  enquiryType: EnquiryType;
  guestMode: GuestMode;
  selectionName: string;
  notes?: string;
}

interface EnquiryContextValue {
  prefill: EnquiryPrefill | null;
  prefillAndScroll: (data: EnquiryPrefill) => void;
  clearPrefill: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);

  const prefillAndScroll = useCallback((data: EnquiryPrefill) => {
    setPrefill(data);
    const target = document.getElementById("visit-enquiry");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const clearPrefill = useCallback(() => {
    setPrefill(null);
  }, []);

  return (
    <EnquiryContext.Provider
      value={{ prefill, prefillAndScroll, clearPrefill }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return ctx;
}
