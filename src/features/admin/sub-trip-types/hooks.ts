"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createSubTripType,
  deleteSubTripType,
  getSubTripTypeById,
  getSubTripTypes,
  updateSubTripType,
} from "./api";
import type { SubTripTypeFormValues, SubTripTypeListParams } from "./types";
import { subTripTypeLanguages } from "./types";

const subTripTypesQueryKey = ["admin", "sub-trip-types"] as const;

export function useSubTripTypesQuery(params: SubTripTypeListParams) {
  return useQuery({
    queryKey: [...subTripTypesQueryKey, params],
    queryFn: () => getSubTripTypes(params),
  });
}

export function useSubTripTypeTranslationsQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...subTripTypesQueryKey, "translations", id],
    queryFn: async () => {
      const responses = await Promise.all(
        subTripTypeLanguages.map((language) =>
          getSubTripTypeById(id as number, language),
        ),
      );

      return subTripTypeLanguages.reduce(
        (names, language, index) => ({
          ...names,
          [language]: responses[index].data.name,
        }),
        {
          en: "",
          fr: "",
          ru: "",
          pl: "",
          ro: "",
        },
      );
    },
  });
}

export function useCreateSubTripTypeMutation() {
  return useAdminMutation(
    (values: SubTripTypeFormValues) => createSubTripType(values),
    {
      queryKey: subTripTypesQueryKey,
      successMessage: "Sub-trip type created.",
      errorMessage: "Unable to create sub-trip type.",
    },
  );
}

export function useUpdateSubTripTypeMutation() {
  return useAdminMutation(
    (values: SubTripTypeFormValues) => updateSubTripType(values),
    {
      queryKey: subTripTypesQueryKey,
      successMessage: "Sub-trip type updated.",
      errorMessage: "Unable to update sub-trip type.",
    },
  );
}

export function useDeleteSubTripTypeMutation() {
  return useAdminMutation((id: number) => deleteSubTripType(id), {
    queryKey: subTripTypesQueryKey,
    successMessage: "Sub-trip type deleted.",
    errorMessage: "Unable to delete sub-trip type.",
  });
}
