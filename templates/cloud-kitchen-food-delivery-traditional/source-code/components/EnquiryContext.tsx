"use client";

import { createContext, useContext, useState } from "react";

export interface EnquiryPrefill {
  eventType: string;
  planSummary: string;
  timestamp: number;
}

interface EnquiryContextValue {
  prefill: EnquiryPrefill | null;
  triggerPrefill: (eventType: string, planSummary: string) => void;
}

const EnquiryContext = createContext<EnquiryContextValue>({
  prefill: null,
  triggerPrefill: () => {},
});

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);

  const triggerPrefill = (eventType: string, planSummary: string) => {
    setPrefill({
      eventType,
      planSummary,
      timestamp: Date.now(),
    });
  };

  return (
    <EnquiryContext.Provider value={{ prefill, triggerPrefill }}>
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  return useContext(EnquiryContext);
}
