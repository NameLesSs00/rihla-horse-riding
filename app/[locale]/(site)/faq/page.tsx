import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { FaqPageJsonLd } from "@/src/components/json-ld";
import { FaqPage } from "@/src/features/faq/components/faq-page";
import { getApiUrl, getLanguageHeaders } from "@/src/shared/config/api";
import { createPageMetadata } from "@/src/shared/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return createPageMetadata({
    title: "Frequently Asked Questions",
    description:
      "Answers to common questions about horse riding in Hurghada, riding levels, what to wear, hotel pickup, and booking with Soul Horses Hurghada.",
    path: "/faq",
    locale,
    image: "/rihla/hero-v3-sea.webp",
    imageAlt: "Frequently asked questions about Soul Horses Hurghada in Hurghada",
  });
}

async function getServerFaqs(locale: string) {
  try {
    const response = await fetch(getApiUrl("/api/Questions?PageSize=50"), {
      headers: getLanguageHeaders(locale),
      next: { revalidate: 3600 },
    });
    if (!response.ok) return [];
    const json = await response.json();
    const items = Array.isArray(json?.data) ? json.data : [];
    return items
      .filter(
        (item: { text?: string; answer?: string }) =>
          typeof item?.text === "string" && typeof item?.answer === "string",
      )
      .map((item: { text: string; answer: string }) => ({
        question: item.text,
        answer: item.answer,
      }));
  } catch {
    return [];
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const faqItems = await getServerFaqs(locale);

  return (
    <>
      <FaqPageJsonLd items={faqItems} />
      <FaqPage />
    </>
  );
}
