"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { siteConfig } from "@/site.config";
import { themeToCssVars } from "@/lib/theme";

type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  mode: ThemeMode;
  toggleMode: () => void;
  setMode: (next: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = "prana-vihara-theme";

function applyThemeVars(mode: ThemeMode) {
  const root = document.documentElement;
  const palette = mode === "dark" ? siteConfig.theme.dark : siteConfig.theme.light;
  const vars = themeToCssVars(palette);
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
  if (mode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(siteConfig.theme.defaultMode);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
      const initial = saved === "dark" || saved === "light" ? saved : siteConfig.theme.defaultMode;
      setModeState(initial);
      applyThemeVars(initial);
    } catch {
      applyThemeVars(siteConfig.theme.defaultMode);
    }
  }, []);

  const setMode = (next: ThemeMode) => {
    setModeState(next);
    applyThemeVars(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const toggleMode = () => {
    setMode(mode === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleMode, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
