import type {
  HeroImage,
  HeroMediaData,
} from "@/src/features/admin/hero-images/types";
import { getApiUrl, getLanguageHeaders } from "@/src/shared/config/api";
import type { AppLocale } from "@/src/i18n/locales";

const MAX_HERO_IMAGES = 3;

interface HeroMediaResponse {
  success: boolean;
  message: string;
  data: HeroMediaData | HeroImage[];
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

export async function getServerHeroMedia(
  locale: string,
): Promise<HeroMediaData | null> {
  try {
    const params = new URLSearchParams({
      PageNumber: "1",
      PageSize: String(MAX_HERO_IMAGES),
    });

    const response = await fetch(getApiUrl(`/api/HeroImage/GetAll?${params}`), {
      headers: getLanguageHeaders(locale as AppLocale),
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const json: HeroMediaResponse = await response.json();
    if (!json.success || !json.data) {
      return null;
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
  } catch {
    return null;
  }
}
