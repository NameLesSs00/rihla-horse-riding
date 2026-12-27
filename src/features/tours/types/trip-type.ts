export interface TripType {
  id: number;
  name: string;
  imageUrl?: string | null;
}

export interface TripTypesResponse {
  success: boolean;
  message: string;
  data: TripType[];
}
