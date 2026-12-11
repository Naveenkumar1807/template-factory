import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/site.config";
import { ThemeProvider } from "@/components/ThemeProvider";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 1600,
        alt: siteConfig.brand.name,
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

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('ks-theme');
    var defaultMode = '${siteConfig.theme.defaultMode}';
    var mode = stored === 'light' || stored === 'dark' ? stored : defaultMode;
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { light, dark } = siteConfig.theme;
  const themeStyle = `
    :root {
      --color-bg: ${light.bg};
      --color-surface: ${light.surface};
      --color-elevated: ${light.elevated};
      --color-text: ${light.text};
      --color-muted: ${light.muted};
      --color-border: ${light.border};
      --color-primary: ${light.primary};
      --color-secondary: ${light.secondary};
      --color-accent: ${light.accent};
    }
    .dark {
      --color-bg: ${dark.bg};
      --color-surface: ${dark.surface};
      --color-elevated: ${dark.elevated};
      --color-text: ${dark.text};
      --color-muted: ${dark.muted};
      --color-border: ${dark.border};
      --color-primary: ${dark.primary};
      --color-secondary: ${dark.secondary};
      --color-accent: ${dark.accent};
    }
  `;

  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeStyle }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased selection:bg-gallery-indigo/30 selection:text-gallery-text">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <ThemeProvider defaultMode={siteConfig.theme.defaultMode}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
