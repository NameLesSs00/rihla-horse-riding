import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import type { TripSubType } from "@/src/features/tours/types/trip";
import { getApiUrl, getImageUrl, getLanguageHeaders } from "@/src/shared/config/api";
import type { AppLocale } from "@/src/i18n/locales";

interface SubTripTypesResponse {
  success: boolean;
  message: string;
  data: TripSubType[];
}

export async function fetchSubTripTypes(
  locale: AppLocale,
  tripTypeId?: number,
): Promise<TripSubType[]> {
  const params = new URLSearchParams({
    PageNumber: "1",
    PageSize: "100",
  });
  if (tripTypeId) {
    params.set("TripTypeId", String(tripTypeId));
  }

  const response = await fetch(getApiUrl(`/api/SubTripTypes?${params}`), {
    headers: getLanguageHeaders(locale),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch sub-trip types");
  }

  const json: SubTripTypesResponse = await response.json();

  if (!json.success || !Array.isArray(json.data)) {
    throw new Error(json.message || "Failed to load sub-trip types");
  }

  return json.data.map((item) => ({
    ...item,
    imageUrl: item.imageUrl ? getImageUrl(item.imageUrl) : null,
  }));
}

export function useSubTripTypesQuery(tripTypeId?: number) {
  const locale = useLocale() as AppLocale;

  return useQuery({
    queryKey: ["sub-trip-types", locale, tripTypeId ?? "all"],
    queryFn: () => fetchSubTripTypes(locale, tripTypeId),
    staleTime: 1000 * 60 * 10,
  });
}
