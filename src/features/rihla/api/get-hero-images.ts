"use client";

import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import type {
  HeroImage,
  HeroMediaData,
  HeroVideo,
} from "@/src/features/admin/hero-images/types";
import { getApiUrl, getLanguageHeaders } from "@/src/shared/config/api";
import type { AppLocale } from "@/src/i18n/locales";

export const MAX_HERO_IMAGES = 3;

interface HeroMediaResponse {
  success: boolean;
  message: string;
  data: HeroMediaData | HeroImage[];
}

export function resolvePublicHeroVideoUrl(
  video: HeroVideo | null | undefined,
): string {
  if (!video?.videoUrl) {
    return "";
  }

  if (video.isExternalUrl || /^https?:\/\//i.test(video.videoUrl)) {
    return video.videoUrl;
  }

  return getApiUrl(video.videoUrl);
}

function normalizeImages(raw: HeroImage[]): HeroImage[] {
  return [...raw]
    .filter((item) => Boolean(item?.imageUrl))
    .sort(
      (a, b) =>
        (a.displayOrder ?? 0) - (b.displayOrder ?? 0) ||
        (a.createdAt || "").localeCompare(b.createdAt || ""),
    )
    .slice(0, MAX_HERO_IMAGES);
}

export async function fetchPublicHeroMedia(
  locale: AppLocale,
): Promise<HeroMediaData> {
  const params = new URLSearchParams({
    PageNumber: "1",
    PageSize: String(MAX_HERO_IMAGES),
  });

  const response = await fetch(getApiUrl(`/api/HeroImage/GetAll?${params}`), {
    headers: getLanguageHeaders(locale),
  });

  if (response.status === 404) {
    return { isDisplayImage: true, images: [], video: null };
  }

  if (!response.ok) {
    throw new Error("Failed to fetch hero media");
  }

  const json: HeroMediaResponse = await response.json();

  if (!json.success || !json.data) {
    return { isDisplayImage: true, images: [], video: null };
  }

  if (Array.isArray(json.data)) {
    return {
      isDisplayImage: true,
      images: normalizeImages(json.data),
      video: null,
    };
  }

  return {
    isDisplayImage: json.data.isDisplayImage ?? true,
    images: normalizeImages(
      Array.isArray(json.data.images) ? json.data.images : [],
    ),
    video: json.data.video ?? null,
  };
}

export async function fetchPublicHeroImages(
  locale: AppLocale,
): Promise<HeroImage[]> {
  const media = await fetchPublicHeroMedia(locale);
  return media.images;
}

export function usePublicHeroMediaQuery(initialData?: HeroMediaData | null) {
  const locale = useLocale() as AppLocale;

  return useQuery({
    queryKey: ["public", "hero-media", locale],
    queryFn: () => fetchPublicHeroMedia(locale),
    initialData: initialData ?? undefined,
    staleTime: 1000 * 60,
  });
}

export function usePublicHeroImagesQuery() {
  const locale = useLocale() as AppLocale;

  return useQuery({
    queryKey: ["public", "hero-images", locale],
    queryFn: () => fetchPublicHeroImages(locale),
    staleTime: 1000 * 60,
  });
}
