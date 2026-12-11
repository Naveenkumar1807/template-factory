import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/site.config";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  metadataBase: new URL(siteConfig.seo.siteUrl),
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    type: "website",
    locale: siteConfig.seo.locale,
    images: [{ url: siteConfig.seo.ogImage, width: 1280, height: 720 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { light, dark, defaultMode } = siteConfig.theme;

  const themeVarsCss = `
    :root {
      --font-display: 'Bodoni Moda', Georgia, serif;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --font-mono: 'Space Mono', ui-monospace, SFMono-Regular, monospace;
      --bg-canvas: ${light.canvas};
      --bg-surface: ${light.surface};
      --bg-card: ${light.card};
      --text-primary: ${light.textPrimary};
      --text-muted: ${light.textMuted};
      --border-color: ${light.border};
      --accent-primary: ${light.accentPrimary};
      --accent-secondary: ${light.accentSecondary};
    }
    html.dark {
      --bg-canvas: ${dark.canvas};
      --bg-surface: ${dark.surface};
      --bg-card: ${dark.card};
      --text-primary: ${dark.textPrimary};
      --text-muted: ${dark.textMuted};
      --border-color: ${dark.border};
      --accent-primary: ${dark.accentPrimary};
      --accent-secondary: ${dark.accentSecondary};
    }
  `;

  const themeInitScript = `
    (function() {
      try {
        var saved = localStorage.getItem('tarasha-theme-mode');
        var mode = (saved === 'light' || saved === 'dark') ? saved : '${defaultMode}';
        if (mode === 'dark') document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en"
      className={defaultMode === "dark" ? "dark" : undefined}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeVarsCss }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-obsidian font-sans text-ivory antialiased selection:bg-brass/25 selection:text-ivory">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-brass focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#0D0B0C]"
        >
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
