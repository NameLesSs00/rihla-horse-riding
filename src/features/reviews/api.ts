import { API_BASE_URL } from "@/src/shared/config/api";
import type {
  ApiResponse,
  ReviewProjectPublic,
  SubmitReviewFormValues,
} from "./types";

function getJsonHeaders() {
  return {
    Accept: "application/json, text/plain, */*",
    "Content-Type": "application/json",
  };
}

export async function getPublicReviews(params: {
  pageNumber: number;
  pageSize: number;
}) {
  try {
    const searchParams = new URLSearchParams();
    searchParams.set("pageNumber", String(params.pageNumber));
    searchParams.set("pageSize", String(params.pageSize));

    const url = `${API_BASE_URL}api/ReviewsProject?${searchParams}`;
    
    const response = await fetch(url, {
      headers: getJsonHeaders(),
      cache: 'no-store',
    });

    if (!response.ok) {
      console.error('Failed to fetch reviews:', response.status, response.statusText);
      return { success: false, message: null, data: [] };
    }

    const data = await response.json();
    return data as ApiResponse<ReviewProjectPublic[]>;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return { success: false, message: null, data: [] };
  }
}

export async function submitReview(values: SubmitReviewFormValues) {
  void values;
  throw new Error(
    "Review submission is unavailable in this read-only preview.",
  );
}
