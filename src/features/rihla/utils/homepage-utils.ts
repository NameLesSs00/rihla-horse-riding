import type { Trip } from "@/src/features/tours/types/trip";

export function getTripCategory(trip: Trip): "sea" | "desert" | null {
  const text = `${trip.subTripType?.tripTypeName ?? ""} ${trip.subTripType?.name ?? ""} ${trip.name}`.toLowerCase();

  if (/sea|beach|boat|island|snorkel|dive|cruise|marine/.test(text)) {
    return "sea";
  }

  if (/desert|land|safari|quad|buggy|camel|horse/.test(text)) {
    return "desert";
  }

  return null;
}

export function stripHtml(value: string) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
