import type { Metadata } from "next";

import { WebSiteJsonLd } from "@/src/components/json-ld";
import { RihlaHomepage } from "@/src/features/rihla/components/rihla-homepage";
import { getServerHeroMedia } from "@/src/features/rihla/api/get-server-hero-media";
import { createPageMetadata } from "@/src/shared/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return createPageMetadata({
    title: "Red Sea & Desert Horseback Riding in Hurghada",
    description:
      "Ride Arabian horses along the turquoise Red Sea shore or across Hurghada's golden desert trails with Soul Horses Hurghada. Sea rides, sunset rides, and private experiences.",
    path: "/",
    locale,
    image: "/rihla/hero-v3-sea.webp",
    imageAlt: "Riders on Arabian horses in the Red Sea at Hurghada",
    keywords: [
      "Soul Horses Hurghada",
      "horse riding Hurghada",
      "Red Sea horse riding",
      "desert horse riding Hurghada",
      "Arabian horse riding Egypt",
      "beach horse riding Hurghada",
      "sunset horse ride Hurghada",
    ],
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const initialHeroMedia = await getServerHeroMedia(locale);

  return (
    <>
      <WebSiteJsonLd locale={locale} />
      <RihlaHomepage initialHeroMedia={initialHeroMedia} />
    </>
  );
}
