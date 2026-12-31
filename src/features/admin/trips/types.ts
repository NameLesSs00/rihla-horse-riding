import {
  adminContentLanguages,
  type AdminContentLanguage,
} from "@/src/features/admin/shared/languages";

export const tripLanguages = adminContentLanguages;

export type TripLanguage = AdminContentLanguage;

export type LocalizedText = {
  en: string;
  fr: string;
  ru: string;
  pl?: string;
  ro?: string;
};

export type DestinationInfo = {
  id: number;
  name: string;
  imageUrl: string;
  isFeatured: boolean;
};

export type TripImage = {
  id: number;
  imageUrl: string;
  isPrimary?: boolean;
};

export type UploadedTripImage = {
  id: number;
  imageUrl: string;
};

export type TripSubType = {
  id: number;
  name: string;
  imageUrl?: string | null;
  tripTypeId: number;
  tripTypeName?: string | null;
};

export type TripTime = {
  id: number;
  startTime: string;
  endTime: string;
  price: number;
};

export type TripTimeInput = {
  id?: number | null;
  startTime: string;
  endTime: string;
  price: number;
};

export type Trip = {
  id: number;
  markerID: string;
  destinationInfo: DestinationInfo | null;
  destination: string | null;
  name: string;
  description: string;
  durationValue: number;
  durationTypeName: string;
  adultPrice: number;
  childPrice: number;
  currencyName: string;
  isActive: boolean;
  displayOrder: number;
  subTripTypeId: number;
  subTripType: TripSubType | null;
  createdBy: string;
  createdAt: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  whatToBring: string[];
  tripTimes: TripTime[];
  images: TripImage[];
};

export type TripTranslations = {
  name: LocalizedText | string;
  description: LocalizedText | string;
  highlights: (LocalizedText | string)[];
  includes: (LocalizedText | string)[];
  excludes: (LocalizedText | string)[];
  whatToBring: (LocalizedText | string)[];
};

export type TripFormValues = TripTranslations & {
  id?: number;
  destinationId: number;
  durationValue: number;
  durationType: number;
  adultPrice: number;
  childPrice: number;
  subTripTypeId: number;
  displayOrder?: number;
  tripTimes: TripTimeInput[];
};

export type TripReorderPayload = {
  id: number;
  newPosition: number;
};

export type TripListParams = {
  pageNumber: number;
  pageSize: number;
  language: TripLanguage;
  minPrice?: string;
  maxPrice?: string;
  typeId?: string;
  subTripTypeId?: string;
  destinationId?: string;
  destination?: string;
  searchItem?: string;
  includeInactive: boolean;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
