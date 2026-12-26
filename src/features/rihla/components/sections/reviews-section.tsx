"use client";

import { useState } from "react";

import { usePublicReviewsQuery } from "@/src/features/reviews/hooks";
import { SubmitReviewDialog } from "@/src/features/reviews/components/submit-review-dialog";
import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";

export function ReviewsSection() {
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
  const {
    data: publicReviewsResponse,
    isLoading: isReviewsLoading,
    error: reviewsError,
    refetch: refetchReviews,
  } = usePublicReviewsQuery({ pageNumber: 1, pageSize: 6 });

  const siteReviews = publicReviewsResponse?.data ?? [];

  return (
    <>
      <RihlaReveal>
        <section className="reviews" id="reviews">
          <div className="wrap">
            <div className="center-top">
              <div className="label">Guest experiences</div>
              <h2>
                What our <span className="accent">riders say</span>
              </h2>
              <p>
                Personal memories from adventures on horseback in Hurghada.
              </p>
              <div style={{ marginTop: "22px" }}>
                <button
                  type="button"
                  className="button"
                  onClick={() => setIsReviewDialogOpen(true)}
                >
                  Write a review
                </button>
              </div>
            </div>

            {isReviewsLoading ? (
              <p className="demo-note" style={{ textAlign: "center" }}>
                Loading reviews...
              </p>
            ) : reviewsError || publicReviewsResponse?.success === false ? (
              <div className="demo-note" style={{ textAlign: "center" }}>
                <p>Reviews could not be loaded.</p>
                <button
                  type="button"
                  className="link"
                  onClick={() => void refetchReviews()}
                >
                  Try again
                </button>
              </div>
            ) : siteReviews.length === 0 ? (
              <p className="demo-note" style={{ textAlign: "center" }}>
                No reviews yet. Be the first to share your experience!
              </p>
            ) : (
              <div className="review-grid">
                {siteReviews.map((review) => {
                  const rating = Math.min(
                    5,
                    Math.max(1, Math.round(review.rate)),
                  );
                  const fullName =
                    `${review.firstName} ${review.lastName}`.trim();
                  const initial = (fullName[0] || "G").toUpperCase();
                  const formattedDate = review.createdAt
                    ? new Date(review.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    : "";

                  return (
                    <article className="review-card" key={review.id}>
                      <div className="review-top">
                        <span
                          className="review-stars"
                          aria-label={`${rating} out of 5 stars`}
                        >
                          {"★".repeat(rating)}
                          {"☆".repeat(5 - rating)}
                        </span>
                        {formattedDate ? (
                          <span className="review-note">{formattedDate}</span>
                        ) : null}
                      </div>
                      <blockquote>&ldquo;{review.comment}&rdquo;</blockquote>
                      <div className="review-person">
                        <span className="review-avatar" aria-hidden="true">
                          {initial}
                        </span>
                        <div>
                          <b>{fullName || "Guest rider"}</b>
                          <small>Verified site review</small>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </RihlaReveal>

      <SubmitReviewDialog
        isOpen={isReviewDialogOpen}
        onClose={() => setIsReviewDialogOpen(false)}
      />
    </>
  );
}
