import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ToastProvider } from "@/components/Toast";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.brand.name,
    locale: siteConfig.seo.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
};

function paletteToCssVars(
  palette: typeof siteConfig.colors.light | typeof siteConfig.colors.dark,
) {
  return {
    "--color-bg": palette.background,
    "--color-surface": palette.surface,
    "--color-card": palette.card,
    "--color-ink": palette.ink,
    "--color-muted": palette.muted,
    "--color-border": palette.border,
    "--color-accent": palette.accent,
    "--color-accent-ink": palette.accentInk,
    "--color-accent-soft": palette.accentSoft,
    "--color-accent-pastel": palette.accentPastel,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lightVars = paletteToCssVars(siteConfig.colors.light);
  const darkVars = paletteToCssVars(siteConfig.colors.dark);

  const themeInitScript = `
    (function() {
      try {
        var saved = localStorage.getItem('vihaan-voyages-theme');
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        var mode = (saved === 'dark' || saved === 'light') ? saved : (prefersDark ? 'dark' : 'light');
        var palettes = ${JSON.stringify({ light: lightVars, dark: darkVars })};
        var root = document.documentElement;
        var vars = palettes[mode];
        for (var k in vars) { root.style.setProperty(k, vars[k]); }
        if (mode === 'dark') { root.classList.add('dark'); } else { root.classList.remove('dark'); }
      } catch (e) {}
    })();
  `;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.brand.name,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    telephone: siteConfig.brand.phoneDisplay,
    email: siteConfig.brand.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.enquirySection.studioLocation.address,
      addressLocality: "Fort Kochi",
      addressRegion: "Kerala",
      postalCode: "682001",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <ToastProvider>
            <SmoothScroll />
            {children}
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
