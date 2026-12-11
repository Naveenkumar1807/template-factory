"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { siteConfig } from "@/site.config";

type ThemeMode = "dark" | "light";

interface ThemeContextValue {
  mode: ThemeMode;
  toggleMode: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: siteConfig.theme.defaultMode,
  toggleMode: () => {},
  mounted: false,
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(siteConfig.theme.defaultMode);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("tarasha-theme-mode");
    const initial: ThemeMode =
      stored === "light" || stored === "dark"
        ? stored
        : siteConfig.theme.defaultMode;
    setMode(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
    setMounted(true);
  }, []);

  const toggleMode = () => {
    setMode((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      window.localStorage.setItem("tarasha-theme-mode", next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleMode, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}
