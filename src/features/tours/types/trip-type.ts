export interface TripType {
  id: number;
  name: string;
  description?: string | null;
  imageUrl?: string | null;
}

export interface TripTypesResponse {
  success: boolean;
  message: string;
  data: TripType[];
}
