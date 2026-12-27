"use client";

import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import type { HeroImage } from "@/src/features/admin/hero-images/types";
import { getApiUrl, getLanguageHeaders } from "@/src/shared/config/api";
import type { AppLocale } from "@/src/i18n/locales";

export const MAX_HERO_IMAGES = 3;

interface HeroImagesResponse {
  success: boolean;
  message: string;
  data: HeroImage[];
}

export async function fetchPublicHeroImages(
  locale: AppLocale,
): Promise<HeroImage[]> {
  const params = new URLSearchParams({
    PageNumber: "1",
    PageSize: String(MAX_HERO_IMAGES),
  });

  const response = await fetch(getApiUrl(`/api/HeroImage/GetAll?${params}`), {
    headers: getLanguageHeaders(locale),
  });

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error("Failed to fetch hero images");
  }

  const json: HeroImagesResponse = await response.json();

  if (!json.success || !Array.isArray(json.data)) {
    return [];
  }

  return [...json.data]
    .filter((item) => Boolean(item?.imageUrl))
    .sort(
      (a, b) =>
        (a.displayOrder ?? 0) - (b.displayOrder ?? 0) ||
        (a.createdAt || "").localeCompare(b.createdAt || ""),
    )
    .slice(0, MAX_HERO_IMAGES);
}

export function usePublicHeroImagesQuery() {
  const locale = useLocale() as AppLocale;

  return useQuery({
    queryKey: ["public", "hero-images", locale],
    queryFn: () => fetchPublicHeroImages(locale),
    staleTime: 1000 * 60 * 5,
  });
}
