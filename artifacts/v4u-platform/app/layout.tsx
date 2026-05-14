import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "./_components/ScrollProgress";
import { CustomCursor } from "./_components/CustomCursor";

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'V4U — V for Unity',
  alternateName: 'Vforunity',
  url: 'https://vforunity.be',
  logo: 'https://vforunity.be/v4u-logo.png',
  image: 'https://vforunity.be/opengraph.jpg',
  description:
    'Belgisch lifestyle- en longevity-coaching platform: persoonlijke begeleiding, cashback-webshop, events en community.',
  email: 'info@vforunity.be',
  areaServed: { '@type': 'AdministrativeArea', name: 'Vlaanderen, België' },
  founder: { '@type': 'Person', name: 'Geert Saerens' },
  knowsAbout: [
    'Lifestyle coaching',
    'Longevity',
    'Mentale gezondheid',
    'Voeding',
    'Beweging',
    'Slaap en herstel',
  ],
} as const;

const professionalServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'V4U Lifestyle & Longevity Coaching',
  url: 'https://vforunity.be/coaching',
  image: 'https://vforunity.be/opengraph.jpg',
  description:
    'Persoonlijke betaalde intake in Vlaanderen, online opvolging via Google Meet. Eén gedeelde reis: Reset, ontdek je echte mogelijkheden, en bouw verder op het thema dat er voor jou toe doet.',
  areaServed: { '@type': 'AdministrativeArea', name: 'Vlaanderen, België' },
  serviceType: 'Lifestyle & Longevity coaching',
  provider: {
    '@type': 'Organization',
    name: 'V4U — V for Unity',
    url: 'https://vforunity.be',
  },
} as const;

const consentDefaultScript = `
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
`;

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
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    title: "V4U",
    capable: true,
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F1E8" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1838" },
  ],
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        {/* ConsentEase: default consent (Google Consent Mode v2) — runs synchronously
            during HTML parse, before the async banner script and before any future tag manager. */}
        <script dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
        <script
          async
          src="https://consentease.io/api/consent/uih8r0mniknm/script.js?v=1778766156963"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd) }}
        />
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
