import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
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
        url: "/v4u-logo.png",
        width: 1200,
        height: 630,
        alt: "V4U — V for Unity",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "V4U — V for Unity",
    description:
      "Belgisch lifestyle-platform: coaching, cashback-webshop, events en community.",
    images: ["/v4u-logo.png"],
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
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
      <body>{children}</body>
    </html>
  );
}
