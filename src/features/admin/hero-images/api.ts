import { adminContentLanguages } from "@/src/features/admin/shared/languages";
import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";
import { getApiUrl } from "@/src/shared/config/api";

import type {
  ApiResponse,
  CreateHeroImageValues,
  HeroImage,
  HeroImageOrder,
  HeroImageTranslations,
  HeroMediaData,
  HeroVideo,
  UpdateHeroImageValues,
  UploadHeroVideoValues,
} from "./types";

const HERO_IMAGE_PAGE_SIZE = 100;

function getJsonHeaders(language = "en") {
  return {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": language,
  };
}

function getHeroImageFormData(
  values: CreateHeroImageValues | UpdateHeroImageValues,
) {
  const formData = new FormData();

  if ("id" in values) {
    formData.append("Id", values.id);
  }

  const enTitle = (values.title.en || "").trim();
  const enDesc = (values.description.en || "").trim();

  for (const language of adminContentLanguages) {
    const suffix = `${language[0].toUpperCase()}${language.slice(1)}`;
    formData.append(`Title.${suffix}`, (values.title[language] || enTitle).trim());
    formData.append(
      `Description.${suffix}`,
      (values.description[language] || enDesc).trim(),
    );
  }
  formData.append("Title.Ro", enTitle);
  formData.append("Description.Ro", enDesc);

  formData.append("DisplayOrder", String(values.displayOrder));

  if (values.imageFile) {
    formData.append("ImageFile", values.imageFile);
  }

  return formData;
}

export function getHeroImageUrl(imageUrl: string) {
  if (!imageUrl) {
    return "";
  }

  if (/^https?:\/\//i.test(imageUrl)) {
    return imageUrl;
  }

  return getApiUrl(imageUrl);
}

export function getHeroVideoUrl(video: HeroVideo | null | undefined) {
  if (!video?.videoUrl) {
    return "";
  }

  if (video.isExternalUrl || /^https?:\/\//i.test(video.videoUrl)) {
    return video.videoUrl;
  }

  return getApiUrl(video.videoUrl);
}

export async function getHeroImages(): Promise<ApiResponse<HeroMediaData>> {
  const searchParams = new URLSearchParams({
    PageNumber: "1",
    PageSize: String(HERO_IMAGE_PAGE_SIZE),
  });
  const response = await adminFetch(
    `/api/HeroImage/GetAll?${searchParams.toString()}`,
    { headers: getJsonHeaders("en") },
  );

  const parsed = await parseApiResponse<
    ApiResponse<HeroMediaData | HeroImage[]>
  >(response, "Unable to load hero media.");

  if (Array.isArray(parsed.data)) {
    return {
      ...parsed,
      data: {
        isDisplayImage: true,
        images: parsed.data,
        video: null,
      },
    };
  }

  return {
    ...parsed,
    data: {
      isDisplayImage: parsed.data?.isDisplayImage ?? true,
      images: Array.isArray(parsed.data?.images) ? parsed.data.images : [],
      video: parsed.data?.video ?? null,
    },
  };
}

export async function updateHeroDisplayMode(isDisplayImage: boolean) {
  const response = await adminFetch("/api/HeroImage/Display", {
    method: "PUT",
    headers: {
      ...getJsonHeaders("en"),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ isDisplayImage }),
  });

  return parseApiResponse<ApiResponse<HeroMediaData>>(
    response,
    "Unable to update hero display mode.",
  );
}

export async function uploadHeroVideo(values: UploadHeroVideoValues) {
  const formData = new FormData();

  if (values.videoFile) {
    formData.append("VideoFile", values.videoFile);
  }

  if (values.videoUrl?.trim()) {
    formData.append("VideoUrl", values.videoUrl.trim());
  }

  const response = await adminFetch("/api/HeroImage/Video", {
    method: "POST",
    headers: {
      Accept: "application/json, text/plain, */*",
    },
    body: formData,
  });

  return parseApiResponse<ApiResponse<HeroVideo>>(
    response,
    "Unable to save hero video.",
  );
}

export async function deleteHeroVideo() {
  const response = await adminFetch("/api/HeroImage/Video", {
    method: "DELETE",
    headers: getJsonHeaders("en"),
  });

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to delete hero video.",
  );
}

export async function getHeroImageById(id: string, language: string) {
  const response = await adminFetch(
    `/api/HeroImage/GetById/${encodeURIComponent(id)}`,
    { headers: getJsonHeaders(language) },
  );

  return parseApiResponse<ApiResponse<HeroImage>>(
    response,
    "Unable to load hero image.",
  );
}

export async function getHeroImageTranslations(
  id: string,
): Promise<{ heroImage: HeroImage; translations: HeroImageTranslations }> {
  const responses = await Promise.all(
    adminContentLanguages.map((language) => getHeroImageById(id, language)),
  );
  const firstResponse = responses[0];

  return {
    heroImage: firstResponse.data,
    translations: {
      title: adminContentLanguages.reduce(
        (translations, language, index) => ({
          ...translations,
          [language]: responses[index].data.title ?? "",
        }),
        { en: "", fr: "", ru: "", pl: "", ro: "" },
      ),
      description: adminContentLanguages.reduce(
        (translations, language, index) => ({
          ...translations,
          [language]: responses[index].data.description ?? "",
        }),
        { en: "", fr: "", ru: "", pl: "", ro: "" },
      ),
    },
  };
}

export async function createHeroImage(values: CreateHeroImageValues) {
  const response = await adminFetch("/api/HeroImage/Create", {
    method: "POST",
    headers: getJsonHeaders(),
    body: getHeroImageFormData(values),
  });

  return parseApiResponse<ApiResponse<HeroImage>>(
    response,
    "Unable to create hero image.",
  );
}

export async function updateHeroImage(values: UpdateHeroImageValues) {
  const response = await adminFetch("/api/HeroImage/Update", {
    method: "PUT",
    headers: getJsonHeaders(),
    body: getHeroImageFormData(values),
  });

  return parseApiResponse<ApiResponse<HeroImage>>(
    response,
    "Unable to update hero image.",
  );
}

export async function reorderHeroImages(imageOrders: HeroImageOrder[]) {
  const response = await adminFetch("/api/HeroImage/Reorder", {
    method: "PUT",
    headers: {
      ...getJsonHeaders(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ imageOrders }),
  });

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to reorder hero images.",
  );
}

export async function deleteHeroImage(id: string) {
  const response = await adminFetch(
    `/api/HeroImage/Delete/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: getJsonHeaders(),
    },
  );

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to delete hero image.",
  );
}
