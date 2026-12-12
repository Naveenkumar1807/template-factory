import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/site.config";
import { themeToCssVars } from "@/lib/theme";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.brand.name,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1280,
        height: 720,
        alt: siteConfig.hero.imageAlt,
      },
    ],
    locale: "en_IN",
    type: "website",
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
  const defaultPalette =
    siteConfig.theme.defaultMode === "dark"
      ? siteConfig.theme.dark
      : siteConfig.theme.light;
  const initialCssVars = themeToCssVars(defaultPalette) as React.CSSProperties;

  const themeInitScript = `
    (function() {
      try {
        var saved = localStorage.getItem('${siteConfig.theme.storageKey}');
        var mode = (saved === 'dark' || saved === 'light') ? saved : '${siteConfig.theme.defaultMode}';
        var palettes = ${JSON.stringify({
          light: themeToCssVars(siteConfig.theme.light),
          dark: themeToCssVars(siteConfig.theme.dark),
        })};
        var root = document.documentElement;
        var vars = palettes[mode];
        for (var k in vars) { root.style.setProperty(k, vars[k]); }
        if (mode === 'dark') { root.classList.add('dark'); } else { root.classList.remove('dark'); }
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en-IN"
      style={initialCssVars}
      className={siteConfig.theme.defaultMode === "dark" ? "dark" : ""}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased bg-canvas text-ink transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:bg-accent focus:text-accentInk focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
