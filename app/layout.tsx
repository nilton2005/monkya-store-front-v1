import { Analytics } from "@vercel/analytics/next";
import { CartProvider } from "components/cart/cart-context";
import { StudioDawnIntro } from "components/experience/studio-dawn-intro";
import { ConditionalFooter } from "components/layout/conditional-footer";
import { Navbar } from "components/layout/navbar";
import { SeasonBanner } from "components/navidad/season-banner";
import { GeistSans } from "geist/font/sans";
import { getCart } from "lib/local-shopify";
import { baseUrl } from "lib/utils";
import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import { ReactNode } from "react";
import { Toaster } from "sonner";
import "./globals.css";

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-josefin",
  display: "swap",
});

const { SITE_NAME } = process.env;
const siteName = SITE_NAME || "Monkya";
const defaultTitle = `${siteName} | Merch premium en algodón Pima y diseño con IA`;
const defaultDescription =
  "Diseño asistido por IA y producción con algodón pima peruano: polos, poleras y merch para startups, equipos tech y creadores.";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "merch para startups",
    "polos algodón pima",
    "polos personalizados",
    "diseño con IA",
    "merch equipos tech Perú",
  ],
  category: "ecommerce",
  robots: {
    follow: true,
    index: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: baseUrl,
    title: defaultTitle,
    description: defaultDescription,
    siteName,
    locale: "es_PE",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteName} · Merch en algodón Pima peruano`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/opengraph-image"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cart = getCart();
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: baseUrl,
    logo: `${baseUrl}/brand/logo.png`,
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: baseUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${baseUrl}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html
      lang="es"
      className={`dark ${GeistSans.variable} ${josefinSans.variable}`}
    >
      <body className="min-h-[100dvh] bg-monkya-canvas font-sans text-monkya-cream antialiased selection:bg-monkya-yellow selection:text-monkya-dark">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
        <CartProvider cartPromise={cart}>
          <StudioDawnIntro />
          <SeasonBanner />
          <Navbar />
          <main>{children}</main>
          <ConditionalFooter />
          <Toaster
            theme="dark"
            closeButton
            toastOptions={{
              className:
                "border border-monkya-cream/15 bg-monkya-surface text-monkya-cream",
            }}
          />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  );
}
