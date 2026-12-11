import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.brand.name,
    locale: siteConfig.seo.locale,
    type: "website",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1280,
        height: 720,
        alt: siteConfig.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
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
      --font-display: 'DM Serif Display', Georgia, serif;
      --font-sans: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace;
      --color-canvas: ${light.canvas};
      --color-surface: ${light.surface};
      --color-card: ${light.card};
      --color-ink: ${light.ink};
      --color-muted: ${light.muted};
      --color-border: ${light.border};
      --color-teal: ${light.teal};
      --color-coral: ${light.coral};
      --color-amber: ${light.amber};
      --color-cobalt: ${light.cobalt};
    }
    html.dark {
      --color-canvas: ${dark.canvas};
      --color-surface: ${dark.surface};
      --color-card: ${dark.card};
      --color-ink: ${dark.ink};
      --color-muted: ${dark.muted};
      --color-border: ${dark.border};
      --color-teal: ${dark.teal};
      --color-coral: ${dark.coral};
      --color-amber: ${dark.amber};
      --color-cobalt: ${dark.cobalt};
    }
  `;

  const themeInitScript = `
    (function() {
      try {
        var saved = localStorage.getItem('kiran-clinic-theme');
        var mode = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : '${defaultMode}');
        if (mode === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch (e) {}
    })();
  `;

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <style dangerouslySetInnerHTML={{ __html: themeVarsCss }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
