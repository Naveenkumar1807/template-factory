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
      --font-display: 'Bricolage Grotesque', system-ui, sans-serif;
      --font-sans: 'Public Sans', system-ui, -apple-system, sans-serif;
      --font-mono: 'Fira Mono', ui-monospace, SFMono-Regular, monospace;
      --bg-canvas: ${light.canvas};
      --bg-surface: ${light.surface};
      --bg-elevated: ${light.elevated};
      --border-color: ${light.border};
      --text-primary: ${light.textPrimary};
      --text-muted: ${light.textMuted};
      --accent-primary: ${light.accentPrimary};
      --accent-secondary: ${light.accentSecondary};
    }
    html.dark {
      --bg-canvas: ${dark.canvas};
      --bg-surface: ${dark.surface};
      --bg-elevated: ${dark.elevated};
      --border-color: ${dark.border};
      --text-primary: ${dark.textPrimary};
      --text-muted: ${dark.textMuted};
      --accent-primary: ${dark.accentPrimary};
      --accent-secondary: ${dark.accentSecondary};
    }
  `;

  const themeInitScript = `
    (function() {
      try {
        var saved = localStorage.getItem('vf-theme');
        var mode = saved || '${defaultMode}';
        if (mode === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en-IN"
      className={defaultMode === "dark" ? "dark" : ""}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeVarsCss }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased selection:bg-copper/30 selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-copper focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
