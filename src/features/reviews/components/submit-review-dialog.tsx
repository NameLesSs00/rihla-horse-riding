"use client";

import { X, Loader2, Star } from "lucide-react";
import { useState, FormEvent } from "react";
import { toast } from "sonner";
import { useSubmitReviewMutation } from "../hooks";
import type { SubmitReviewFormValues } from "../types";

type SubmitReviewDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function SubmitReviewDialog({
  isOpen,
  onClose,
}: SubmitReviewDialogProps) {
  const [formData, setFormData] = useState<SubmitReviewFormValues>({
    firstName: "",
    lastName: "",
    email: "",
    comment: "",
    rate: 5,
  });

  const submitMutation = useSubmitReviewMutation();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    submitMutation.mutate(formData, {
      onSuccess: () => {
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          comment: "",
          rate: 5,
        });
        toast.success("Thank you! Your review has been submitted.");
        submitMutation.reset();
        onClose();
      },
    });
  }

  function handleClose() {
    if (!submitMutation.isPending) {
      submitMutation.reset();
      onClose();
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#20303b]/60 p-4 backdrop-blur-[4px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[21px] bg-white text-[#27323b] shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
        {/* Header */}
        <div className="relative border-b border-[#e3e6e8] p-6">
          <button
            type="button"
            onClick={handleClose}
            disabled={submitMutation.isPending}
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#f1f3f4] text-[#27323b] transition-colors hover:bg-[#e3e6e8] disabled:opacity-50"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
          <h2 className="pr-10 font-heading text-2xl font-bold leading-tight tracking-[-0.03em] text-[#27323b]">
            Share your story
          </h2>
          <p className="mt-1.5 text-sm text-[#68737b]">
            Tell us about your experience with Soul Horses Hurghada
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            {/* Rating */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#27323b]">
                Your Rating *
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    aria-label={`Rate ${rating} out of 5 stars`}
                    onClick={() => setFormData({ ...formData, rate: rating })}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-8 w-8 ${
                        rating <= formData.rate
                          ? "fill-[#e8a244] text-[#e8a244]"
                          : "fill-[#e3e6e8] text-[#e3e6e8]"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Name Fields */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-1.5 block text-xs font-bold text-[#27323b]"
                >
                  First Name *
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  className="w-full rounded-[10px] border border-[#dce1e4] bg-white px-3.5 py-2.5 text-sm text-[#27323b] transition-colors placeholder:text-[#8c979f] focus:border-[#3898b8] focus:outline-none focus:ring-2 focus:ring-[#3898b8]/15"
                  placeholder="Enter your first name"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="mb-1.5 block text-xs font-bold text-[#27323b]"
                >
                  Last Name *
                </label>
                <input
                  id="lastName"
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  className="w-full rounded-[10px] border border-[#dce1e4] bg-white px-3.5 py-2.5 text-sm text-[#27323b] transition-colors placeholder:text-[#8c979f] focus:border-[#3898b8] focus:outline-none focus:ring-2 focus:ring-[#3898b8]/15"
                  placeholder="Enter your last name"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-bold text-[#27323b]"
              >
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full rounded-[10px] border border-[#dce1e4] bg-white px-3.5 py-2.5 text-sm text-[#27323b] transition-colors placeholder:text-[#8c979f] focus:border-[#3898b8] focus:outline-none focus:ring-2 focus:ring-[#3898b8]/15"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Comment */}
            <div>
              <label
                htmlFor="comment"
                className="mb-1.5 block text-xs font-bold text-[#27323b]"
              >
                Your Review *
              </label>
              <textarea
                id="comment"
                required
                value={formData.comment}
                onChange={(e) =>
                  setFormData({ ...formData, comment: e.target.value })
                }
                rows={4}
                className="w-full rounded-[10px] border border-[#dce1e4] bg-white px-3.5 py-2.5 text-sm text-[#27323b] transition-colors placeholder:text-[#8c979f] focus:border-[#3898b8] focus:outline-none focus:ring-2 focus:ring-[#3898b8]/15"
                placeholder="Share your experience with us..."
              />
            </div>

            {/* Error Message */}
            {submitMutation.isError && (
              <div className="rounded-[10px] border border-[#bde3f2] bg-[#eef8fc] p-3 text-sm text-[#247a9a]">
                Failed to submit review. Please try again.
              </div>
            )}

            {/* Success Message */}
            {submitMutation.isSuccess && (
              <div className="rounded-[10px] bg-green-50 p-3 text-sm text-green-800">
                Thank you! Your review has been submitted successfully.
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={submitMutation.isPending}
              className="flex-1 rounded-[12px] border border-[#3898b8]/35 bg-white px-5 py-3 text-sm font-bold text-[#3898b8] transition-colors hover:bg-[#eef8fc] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitMutation.isPending}
              style={{ color: "#ffffff" }}
              className="flex flex-1 items-center justify-center gap-2 rounded-[12px] bg-[#3898b8] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#247a9a] disabled:opacity-50"
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Review"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
