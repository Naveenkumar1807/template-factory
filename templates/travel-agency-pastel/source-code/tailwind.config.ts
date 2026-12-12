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
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        card: "var(--color-card)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
        accent: "var(--color-accent)",
        "accent-ink": "var(--color-accent-ink)",
        "accent-soft": "var(--color-accent-soft)",
        "pastel-mint": "var(--color-pastel-mint)",
        "pastel-mint-ink": "var(--color-pastel-mint-ink)",
        "pastel-sky": "var(--color-pastel-sky)",
        "pastel-sky-ink": "var(--color-pastel-sky-ink)",
        "pastel-butter": "var(--color-pastel-butter)",
        "pastel-butter-ink": "var(--color-pastel-butter-ink)",
        "pastel-lavender": "var(--color-pastel-lavender)",
        "pastel-lavender-ink": "var(--color-pastel-lavender-ink)",
      },
    },
  },
  plugins: [],
};

export default config;
