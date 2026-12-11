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
    locale: "en_IN",
    images: [{ url: siteConfig.seo.ogImage, width: 1280, height: 720 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { light, dark } = siteConfig.theme;

  const themeVarsCss = `
    :root {
      --font-display: 'Outfit', system-ui, -apple-system, sans-serif;
      --font-sans: 'Manrope', system-ui, -apple-system, sans-serif;
      --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace;
      --bg-canvas: ${light.canvas};
      --bg-surface: ${light.surface};
      --bg-card: ${light.card};
      --text-primary: ${light.textPrimary};
      --text-muted: ${light.textMuted};
      --border-color: ${light.border};
      --accent-primary: ${light.accentPrimary};
      --accent-secondary: ${light.accentSecondary};
      --accent-amber: ${light.accentAmber};
      --accent-cyan: ${light.accentCyan};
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
      --accent-amber: ${dark.accentAmber};
      --accent-cyan: ${dark.accentCyan};
    }
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeVarsCss }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased selection:bg-coral/20 selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-coral focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
