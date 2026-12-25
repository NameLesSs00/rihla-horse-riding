import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import type { AppLocale } from "@/src/i18n/locales";


export interface CreateReviewPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  tripId: number;
  comment: string;
  rate: number;
}

export function useCreateReviewMutation() {
  const queryClient = useQueryClient();
  const locale = useLocale() as AppLocale;

  return useMutation({
    mutationFn: async (payload: CreateReviewPayload) => {
      void payload;
      throw new Error(
        "Review submission is unavailable in this read-only preview.",
      );
    },
    onSuccess: (_, variables) => {
      // Invalidate both trip-specific and global homepage reviews queries
      queryClient.invalidateQueries({
        queryKey: ["reviews", "trip", locale, variables.tripId],
      });
      queryClient.invalidateQueries({
        queryKey: ["reviews", "all", locale],
      });
    },
  });
}
