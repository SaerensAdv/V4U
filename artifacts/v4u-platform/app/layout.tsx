import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
