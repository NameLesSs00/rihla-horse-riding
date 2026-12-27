import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { BreadcrumbJsonLd } from "@/src/components/json-ld";
import { DestinationsPage } from "@/src/features/destinations/components/destinations-page";
import { createPageMetadata, getLocalizedUrl } from "@/src/shared/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return createPageMetadata({
    title: "Horse Riding Destinations & Routes in Hurghada",
    description:
      "Explore Red Sea coastal routes, desert mountain trails, and scenic riding destinations around Hurghada with Soul Horses Hurghada.",
    path: "/experiences",
    locale,
    image: "/rihla/destinations-hero.jpg",
    imageAlt: "Coastal horse riding destination in Hurghada, Egypt",
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const tNav = await getTranslations({ locale, namespace: "Navigation" });

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: tNav("home"), url: getLocalizedUrl("/", locale) },
          { name: tNav("destinations"), url: getLocalizedUrl("/experiences", locale) },
        ]}
      />
      <DestinationsPage />
    </>
  );
}
