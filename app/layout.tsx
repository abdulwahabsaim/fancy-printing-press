// FILE: app/layout.tsx

import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLdSchema } from "@/components/json-ld-schema";
import { ThemeProvider } from "@/components/theme-provider";

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fancyprintingpress.com"),
  title: {
    default: "Fancy Printing Press | Printing in Gujranwala Cantt",
    template: "%s | Fancy Printing Press",
  },
  description:
    "Business cards, wedding cards, flex banners, thesis binding, rubber stamps and printed mugs. A printing press at Bank More, Gujranwala Cantt, for over 20 years.",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Fancy Printing Press | Gujranwala Cantt",
    description: "Cards, banners, books and stamps, printed in Gujranwala for over 20 years.",
    url: "https://fancyprintingpress.com",
    siteName: "Fancy Printing Press",
    images: "/social-card.png",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fancy Printing Press | Printing in Gujranwala Cantt",
    description: "Cards, banners, books and stamps, printed in Gujranwala for over 20 years.",
    images: ["/social-card.png"],
  },
  keywords: [
    "printing press gujranwala",
    "business cards gujranwala",
    "wedding cards",
    "flex printing",
    "thesis binding",
    "rubber stamps",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  // ds-allow-hardcode: metadata needs literal colours
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" }, // ds-allow-hardcode
    { media: "(prefers-color-scheme: dark)", color: "#000000" }, // ds-allow-hardcode
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <JsonLdSchema />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
