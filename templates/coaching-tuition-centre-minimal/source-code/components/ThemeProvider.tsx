"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { siteConfig } from "@/site.config";

type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  mode: ThemeMode;
  mounted: boolean;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: siteConfig.theme.defaultMode,
  mounted: false,
  toggleMode: () => {},
});

const STORAGE_KEY = "sankalp-theme-mode";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(siteConfig.theme.defaultMode);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setMode(isDark ? "dark" : "light");
    setMounted(true);
  }, []);

  const toggleMode = useCallback(() => {
    setMode((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage restriction errors
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ mode, mounted, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
