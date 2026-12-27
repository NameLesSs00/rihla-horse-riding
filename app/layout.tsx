import type { Metadata } from "next";
import localFont from "next/font/local";
import { getLocale } from "next-intl/server";
import "./globals.css";

import { Providers } from "./providers";
import { ScrollToTop } from "@/src/components/scroll-to-top";
import { defaultLocale } from "@/src/i18n/locales";
import { SITE } from "@/src/shared/config/site-config";
import {
  DEFAULT_BRAND_NAME,
  DEFAULT_SEO_KEYWORDS,
  resolveOgImageUrl,
} from "@/src/shared/seo/metadata";

const dmSans = localFont({
  src: [
    {
      path: "./fonts/dm-sans-latin-wght-normal.woff2",
      weight: "100 1000",
      style: "normal",
    },
    {
      path: "./fonts/dm-sans-latin-ext-wght-normal.woff2",
      weight: "100 1000",
      style: "normal",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const manrope = localFont({
  src: [
    {
      path: "./fonts/manrope-latin-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "./fonts/manrope-latin-ext-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const defaultOgImage = resolveOgImageUrl("/rihla/hero-v3-sea.webp");

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: DEFAULT_BRAND_NAME,
  title: {
    default: `${DEFAULT_BRAND_NAME} | Horseback Experiences in Hurghada`,
    template: `%s | ${DEFAULT_BRAND_NAME}`,
  },
  description:
    "Explore horseback riding along the Red Sea and across the Egyptian desert with Soul Horses Hurghada.",
  keywords: DEFAULT_SEO_KEYWORDS,
  authors: [{ name: DEFAULT_BRAND_NAME }],
  creator: DEFAULT_BRAND_NAME,
  publisher: DEFAULT_BRAND_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: DEFAULT_BRAND_NAME,
    url: SITE.url,
    locale: "en_US",
    title: `${DEFAULT_BRAND_NAME} | Horseback Experiences in Hurghada`,
    description:
      "Explore horseback riding along the Red Sea and across the Egyptian desert with Soul Horses Hurghada.",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${DEFAULT_BRAND_NAME} — horseback experience in Hurghada`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${DEFAULT_BRAND_NAME} | Horseback Experiences in Hurghada`,
    description:
      "Explore horseback riding along the Red Sea and across the Egyptian desert with Soul Horses Hurghada.",
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let locale: string = defaultLocale;
  try {
    locale = await getLocale();
  } catch {
    locale = defaultLocale;
  }

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${dmSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ScrollToTop />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
