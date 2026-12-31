export interface TripImage {
  id: number;
  imageUrl: string;
  isPrimary: boolean;
}

export interface DestinationInfo {
  id: number;
  name: string;
  imageUrl: string;
  isFeatured: boolean;
}

export interface TripSubType {
  id: number;
  name: string;
  imageUrl?: string | null;
  tripTypeId: number;
  tripTypeName?: string | null;
}

export interface TripTime {
  id: number;
  startTime: string;
  endTime: string;
  price: number;
}

export interface Trip {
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
  displayOrder?: number;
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
}

export interface TripsResponse {
  success: boolean;
  message: string;
  data: Trip[];
}

export function getTripStartingPrice(trip: Trip): number {
  const slotPrices = (trip.tripTimes ?? [])
    .map((slot) => Number(slot.price))
    .filter((value) => Number.isFinite(value) && value >= 0);

  if (slotPrices.length > 0) {
    return Math.min(...slotPrices);
  }

  const fallback = Number(trip.adultPrice);
  return Number.isFinite(fallback) ? fallback : 0;
}

export function formatTripTimeRange(
  startTime?: string | null,
  endTime?: string | null,
): string {
  if (!startTime || !endTime) return "";
  return `${startTime.slice(0, 5)} – ${endTime.slice(0, 5)}`;
}
