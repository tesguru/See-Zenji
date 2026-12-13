import type { Metadata, Viewport } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";
import "./shared-ui.css";
import { site } from "@/lib/site";
import { AuthProvider } from "@/components/auth/AuthProvider";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1f6a4a",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "SeeZenji | Apartments & Stays in Zanzibar",
    template: "%s | SeeZenji",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "travel",
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/brand/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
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
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: "SeeZenji | Apartments & Stays in Zanzibar",
    description: site.description,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "SeeZenji - Find your place in Zanzibar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SeeZenji | Apartments & Stays in Zanzibar",
    description: site.description,
    images: ["/og-image.svg"],
    creator: "@seezenji",
  },
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/brand/seezenji-logo-white.png`,
        email: site.email,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: site.email,
          areaServed: "TZ",
          availableLanguage: ["en", "sw"],
        },
        sameAs: [site.social.instagram, site.social.facebook, site.social.x],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: "en",
        potentialAction: {
          "@type": "SearchAction",
          target: `${site.url}/apartments?area={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "LodgingBusiness",
        "@id": `${site.url}/#lodging`,
        name: site.name,
        url: site.url,
        description: site.description,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Zanzibar",
          addressCountry: "TZ",
        },
        areaServed: {
          "@type": "Place",
          name: "Zanzibar, Tanzania",
        },
      },
    ],
  };

  return (
    <html lang="en" className={urbanist.variable}>
      <body className={`${urbanist.className} min-h-screen bg-sand text-ink antialiased`}>
        <AuthProvider>
          {children}
        </AuthProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
