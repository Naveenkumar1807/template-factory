"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { siteConfig } from "@/site.config";
import { themeToCssVars } from "@/lib/theme";

type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  mode: ThemeMode;
  toggleTheme: () => void;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: siteConfig.theme.defaultMode,
  toggleTheme: () => {},
  setMode: () => {},
});

function applyPalette(mode: ThemeMode) {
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
      const saved = localStorage.getItem(siteConfig.theme.storageKey);
      if (saved === "light" || saved === "dark") {
        setModeState(saved);
        applyPalette(saved);
        return;
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
    applyPalette(siteConfig.theme.defaultMode);
  }, []);

  const setMode = (next: ThemeMode) => {
    setModeState(next);
    applyPalette(next);
    try {
      localStorage.setItem(siteConfig.theme.storageKey, next);
    } catch {
      // Ignore storage failures
    }
  };

  const toggleTheme = () => {
    setMode(mode === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
