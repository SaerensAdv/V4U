import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vforunity.be"),
  title: {
    default: "V4U — V for Unity | Lifestyle coaching, cashback en community",
    template: "%s | V4U",
  },
  description:
    "V4U / V for Unity is een Belgisch lifestyle-platform: 1-op-1 coaching, een groeiende webshop met cashback, events en een netwerk dat elkaar versterkt.",
  keywords: [
    "V4U",
    "V for Unity",
    "lifestyle coaching",
    "cashback",
    "België",
    "community",
    "coaching traject",
  ],
  openGraph: {
    type: "website",
    locale: "nl_BE",
    url: "https://vforunity.be",
    siteName: "V4U",
    title: "V4U — V for Unity",
    description:
      "Belgisch lifestyle-platform: coaching, cashback-webshop, events en community.",
    images: [
      {
        url: "/opengraph.jpg",
        width: 1280,
        height: 720,
        alt: "V4U — V for Unity",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "V4U — V for Unity",
    description:
      "Belgisch lifestyle-platform: coaching, cashback-webshop, events en community.",
    images: ["/opengraph.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "any" },
    ],
    shortcut: "/favicon.png",
    apple: { url: "/favicon.png", sizes: "180x180", type: "image/png" },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        {/* ConsentEase: set default consent BEFORE any tag manager loads */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'analytics_storage': 'denied',
              'functionality_storage': 'denied',
              'personalization_storage': 'denied',
              'security_storage': 'granted',
              'wait_for_update': 500
            });
            gtag('set', 'ads_data_redaction', true);
            gtag('set', 'url_passthrough', true);
          `}
        </Script>
        {/* ConsentEase: load consent banner */}
        <Script
          src="https://consentease.io/api/consent/uih8r0mniknm/script.js?v=1778766156963"
          strategy="afterInteractive"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
