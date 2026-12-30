import {
  adminContentLanguages,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";

export const subTripTypeLanguages = adminContentLanguages;

export type SubTripTypeLanguage = AdminContentLanguage;

export type SubTripType = {
  id: number;
  name: string;
  imageUrl?: string | null;
  tripTypeId: number;
  tripTypeName?: string | null;
};

export type SubTripTypeNames = {
  en: string;
  fr: string;
  ru: string;
  pl?: string;
  ro?: string;
};

export type SubTripTypeFormValues = {
  id?: number;
  tripTypeId: number;
  name: SubTripTypeNames | string;
  image: File | null;
};

export type SubTripTypeListParams = {
  pageNumber: number;
  pageSize: number;
  language: SubTripTypeLanguage;
  tripTypeId?: number;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
