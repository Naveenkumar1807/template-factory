"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("zaffran-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to sunlit courtyard light mode" : "Switch to candlelit dark mode"}
      className="inline-flex h-10 items-center gap-2 border border-hairline bg-card px-3 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-terracotta hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
    >
      {mounted && isDark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
          <span className="hidden sm:inline">Daylight</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-kokum" aria-hidden="true" />
          <span className="hidden sm:inline">Candlelit</span>
        </>
      )}
    </button>
  );
}
