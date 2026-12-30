import { adminFetch, parseApiResponse } from "@/src/features/admin/auth/api";

import type {
  ApiResponse,
  SubTripType,
  SubTripTypeFormValues,
  SubTripTypeLanguage,
  SubTripTypeListParams,
} from "./types";

function getJsonHeaders(language?: SubTripTypeLanguage) {
  return {
    Accept: "application/json, text/plain, */*",
    ...(language ? { "Accept-Language": language } : {}),
  };
}

export async function getSubTripTypes(params: SubTripTypeListParams) {
  const searchParams = new URLSearchParams();
  searchParams.set("PageNumber", String(params.pageNumber));
  searchParams.set("PageSize", String(params.pageSize));
  if (params.tripTypeId) {
    searchParams.set("TripTypeId", String(params.tripTypeId));
  }

  const response = await adminFetch(`/api/SubTripTypes?${searchParams}`, {
    headers: getJsonHeaders(params.language),
  });

  return parseApiResponse<ApiResponse<SubTripType[]>>(
    response,
    "Unable to load sub-trip types.",
  );
}

export async function getSubTripTypeById(
  id: number,
  language: SubTripTypeLanguage,
) {
  const response = await adminFetch(`/api/SubTripTypes/${id}`, {
    headers: getJsonHeaders(language),
  });

  return parseApiResponse<ApiResponse<SubTripType>>(
    response,
    "Unable to load sub-trip type.",
  );
}

function buildSubTripTypeFormData(values: SubTripTypeFormValues) {
  const formData = new FormData();
  if (values.id) {
    formData.append("Id", String(values.id));
  }
  formData.append("TripTypeId", String(values.tripTypeId));

  const names =
    typeof values.name === "string"
      ? { en: values.name, fr: values.name, ru: values.name, pl: values.name }
      : values.name;
  const englishName = (names.en || "").trim();
  const frenchName = (names.fr || englishName).trim();
  const russianName = (names.ru || englishName).trim();
  const polishName = (names.pl || englishName).trim();

  formData.append("Name.En", englishName);
  formData.append("Name.Fr", frenchName);
  formData.append("Name.Ru", russianName);
  formData.append("Name.Pl", polishName);
  formData.append("Name.Ro", englishName);

  if (values.image) {
    formData.append("Image", values.image);
  }

  return formData;
}

export async function createSubTripType(values: SubTripTypeFormValues) {
  const response = await adminFetch("/api/SubTripTypes", {
    method: "POST",
    headers: getJsonHeaders(),
    body: buildSubTripTypeFormData(values),
  });

  return parseApiResponse<ApiResponse<SubTripType>>(
    response,
    "Unable to create sub-trip type.",
  );
}

export async function updateSubTripType(values: SubTripTypeFormValues) {
  const response = await adminFetch("/api/SubTripTypes", {
    method: "PUT",
    headers: getJsonHeaders(),
    body: buildSubTripTypeFormData(values),
  });

  return parseApiResponse<ApiResponse<SubTripType>>(
    response,
    "Unable to update sub-trip type.",
  );
}

export async function deleteSubTripType(id: number) {
  const response = await adminFetch(`/api/SubTripTypes/${id}`, {
    method: "DELETE",
    headers: getJsonHeaders(),
  });

  return parseApiResponse<ApiResponse<string>>(
    response,
    "Unable to delete sub-trip type.",
  );
}
