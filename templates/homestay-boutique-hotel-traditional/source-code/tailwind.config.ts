import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./site.config.ts",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        card: "var(--bg-card)",
        ink: "var(--text-primary)",
        muted: "var(--text-muted)",
        hairline: "var(--border-color)",
        indigo: "var(--accent-indigo)",
        sindoor: "var(--accent-sindoor)",
        brass: "var(--accent-brass)",
        teak: "var(--accent-teak)",
      },
    },
  },
  plugins: [],
};

export default config;
