"use client";

import { useEffect, useState } from "react";
import { MapPin, Star, Clock, Compass, Heart, ShieldCheck, Zap } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Trip } from "@/src/features/tours/types/trip";
import { useSavedTripsStore } from "@/src/store/use-saved-trips-store";
import { formatTripDuration } from "@/src/features/tours/utils/format-trip-duration";

interface TripTitleProps {
  trip: Trip;
  averageRating: number;
  totalReviews: number;
}

export function TripTitle({ trip, averageRating, totalReviews }: TripTitleProps) {
  const locale = useLocale();
  const t = useTranslations("TripsPage.single.title");
  const [mounted, setMounted] = useState(false);
  const isSaved = useSavedTripsStore((state) => state.isTripSaved(trip.id));
  const toggleSaveTrip = useSavedTripsStore((state) => state.toggleSaveTrip);

  useEffect(() => {
    setMounted(true);
  }, []);

  const destinationName = trip.destinationInfo?.name || t("defaultDestination");

  return (
    <div className="flex flex-col gap-6">
      {/* Top Meta Badges + Save Button */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Destination Pill */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e3e6e8] bg-[#eef8fc] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-ocean)]">
            <MapPin size={13} className="text-[var(--color-ocean)]" />
            <span>{destinationName}, {t("country")}</span>
          </div>

          {/* Tour Type Pill */}
          {(trip.subTripType?.name || trip.subTripType?.tripTypeName) && (
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#f1d8b7] bg-[#fff4e4] px-3.5 py-1.5 text-xs font-semibold text-[#a86300]">
              <Compass size={13} className="text-[#a86300]" />
              <span>
                {trip.subTripType.tripTypeName &&
                trip.subTripType.name &&
                trip.subTripType.tripTypeName.toLowerCase() !==
                  trip.subTripType.name.toLowerCase()
                  ? `${trip.subTripType.tripTypeName} · ${trip.subTripType.name}`
                  : trip.subTripType.name || trip.subTripType.tripTypeName}
              </span>
            </div>
          )}

          {/* Instant Confirmation Pill */}
          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 border border-emerald-200/60">
            <Zap size={12} className="text-emerald-600" />
            <span>{t("instantConfirmation")}</span>
          </div>
        </div>

        {/* Wishlist / Save Button */}
        <button
          type="button"
          onClick={() => toggleSaveTrip(trip)}
          aria-label={mounted && isSaved ? t("removeSaved") : t("save")}
          className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-sm ${
            mounted && isSaved
              ? "border-[#bde3f2] bg-[#eef8fc] text-[#3898b8]"
              : "border-[#e3e6e8] bg-white text-[#68737b] hover:border-[#3898b8] hover:bg-[#eef8fc] hover:text-[#3898b8]"
          }`}
        >
          <Heart
            size={16}
            className={`transition-colors ${
              mounted && isSaved
                ? "fill-[#3898b8] text-[#3898b8]"
                : "fill-none text-[#8c979f]"
            }`}
          />
          <span>{mounted && isSaved ? t("saved") : t("save")}</span>
        </button>
      </div>

      {/* Main Title Heading */}
      <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-[var(--color-deep-ocean)] sm:text-3xl lg:text-4xl">
        {trip.name}
      </h1>

      {/* Rating & Fast Info Line */}
      <div className="flex flex-wrap items-center gap-4 border-b border-[#e3e6e8] pb-2 text-sm text-[var(--color-muted)]">
        <div className="flex items-center gap-1.5">
          {totalReviews > 0 ? (
            <>
              <Star
                size={17}
                className="fill-[var(--color-brand-orange)] text-[var(--color-brand-orange)]"
              />
              <span className="font-bold text-[var(--color-deep-ocean)]">
                {averageRating.toFixed(1)}
              </span>
              <span className="text-[var(--color-muted)]">
                ({t("reviewCount", { count: totalReviews })})
              </span>
            </>
          ) : (
            <>
              <Star size={17} className="fill-slate-200 text-slate-300" />
              <span className="font-medium text-[var(--color-muted)]">
                {t("noReviews")}
              </span>
            </>
          )}
        </div>

        <span className="text-[#e3e6e8]">•</span>

        <div className="flex items-center gap-1.5 font-medium text-[var(--color-deep-ocean)]">
          <Clock size={16} className="text-[var(--color-brand-orange)]" />
          <span>{formatTripDuration(trip.durationValue, trip.durationTypeName, locale)}</span>
        </div>

        <span className="text-[#e3e6e8]">•</span>

        <div className="flex items-center gap-1.5 font-medium text-[var(--color-deep-ocean)]">
          <ShieldCheck size={16} className="text-emerald-600" />
          <span>{t("freeCancellation")}</span>
        </div>
      </div>
    </div>
  );
}
