"use client";

import { MapPin, Clock, Heart, ShoppingCart } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AppImage } from "@/src/shared/components/app-image";
import { Link } from "@/src/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useState, useSyncExternalStore } from "react";

import {
  getTripStartingPrice,
  type Trip,
} from "@/src/features/tours/types/trip";
import { generateTripSlug } from "@/src/features/tours/utils/slugify";
import { useSavedTripsStore } from "@/src/store/use-saved-trips-store";
import { useCartStore } from "@/src/store/use-cart-store";
import { AvailabilityModal } from "@/src/features/tours/components/single/availability-modal";
import type { AppLocale } from "@/src/i18n/locales";

interface TourCardProps {
  trip: Trip;
}

const subscribeToHydration = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );
}

export function TourCard({ trip }: TourCardProps) {
  const queryClient = useQueryClient();
  const locale = useLocale() as AppLocale;
  const t = useTranslations("Tours");

  const mounted = useHydrated();
  const [isAvailabilityOpen, setIsAvailabilityOpen] = useState(false);

  const isSaved = useSavedTripsStore((state) => state.isTripSaved(trip.id));
  const toggleSaveTrip = useSavedTripsStore((state) => state.toggleSaveTrip);

  const cartItems = useCartStore((state) => state.items);
  const isInCart = mounted && cartItems.some((item) => item.trip.id === trip.id);

  const primaryImage =
    trip.images.find((img) => img.isPrimary) || trip.images[0];

  const tripUrl = `/trips/${generateTripSlug(trip.id, trip.name)}`;

  const cleanDescription = (trip.description || "")
    .replace(/[#*_`~>[\]]/g, "")
    .trim();

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const wasSaved = isSaved;
    toggleSaveTrip(trip);
    toast.success(
      wasSaved ? "Removed from saved trips." : "Added to saved trips.",
    );
  };

  const handleCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAvailabilityOpen(true);
  };

  const seedTripCache = () => {
    queryClient.setQueryData(["trip", locale, trip.id], trip);
  };

  const startingPrice = getTripStartingPrice(trip);
  const formattedPrice = startingPrice > 0 ? `€${startingPrice}` : null;
  const categoryLabel =
    trip.subTripType?.name?.trim() ||
    trip.subTripType?.tripTypeName?.trim() ||
    t("featuredTrip");

  return (
    <>
      <article className="group relative isolate flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[21px] border border-[#e1e5e7] bg-white transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_10px_28px_rgba(38,50,59,0.04)]">
        <Link
          href={tripUrl}
          onClick={seedTripCache}
          onMouseEnter={seedTripCache}
          aria-label={trip.name}
          className="absolute inset-0 z-10"
        />

        {/* Top Image Container (.tourpic) */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#f5f6f7]">
          <AppImage
            src={primaryImage?.imageUrl}
            alt={trip.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Top-left Pill Tag (.tag) */}
          <div className="absolute top-[17px] left-[17px] z-10 pointer-events-none">
            <span className="inline-flex items-center rounded-full bg-white px-3 py-[7px] text-[11px] font-bold text-[#27323b] shadow-xs">
              {categoryLabel}
            </span>
          </div>

          {/* Heart / Saved Toggle Button */}
          <button
            type="button"
            onClick={handleHeartClick}
            aria-label={
              mounted && isSaved ? t("unsaveTrip") : t("saveTrip")
            }
            className="absolute top-4 right-4 z-20 size-9 rounded-full bg-black/25 backdrop-blur-[2px] flex items-center justify-center text-white transition-all hover:bg-black/45 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <Heart
              className={`size-[18px] transition-colors ${
                mounted && isSaved
                  ? "fill-red-500 text-red-500"
                  : "text-white fill-none stroke-[2.1]"
              }`}
            />
          </button>
        </div>

        {/* Content Area (.tourbody) */}
        <div className="flex flex-1 flex-col p-[19px] lg:p-[23px]">
          {/* Metadata Row (.tourmeta) */}
          <div className="mb-2 flex items-center gap-3 text-[13px] text-[#68737b]">
            <div className="flex items-center gap-1.5 truncate">
              <MapPin className="size-3.5 shrink-0 text-[#3898b8]" />
              <span className="truncate">{trip.destinationInfo?.name || "Hurghada"}</span>
            </div>
            {trip.durationValue > 0 && (
              <div className="flex items-center gap-1.5 shrink-0">
                <Clock className="size-3.5 shrink-0 text-[#3898b8]" />
                <span>
                  {trip.durationValue} {trip.durationTypeName}
                </span>
              </div>
            )}
          </div>

          {/* Trip Title */}
          <h3 className="font-heading mb-2.5 line-clamp-2 text-[23px] font-extrabold leading-[1.3] tracking-[-0.025em] text-[#27323b] transition-colors group-hover:text-[#3898b8]">
            {trip.name}
          </h3>

          {/* Description snippet */}
          <p className="tour-card-description mb-5 text-[15px] leading-relaxed text-[#68737b]">
            {cleanDescription || t("defaultDescription")}
          </p>

          {/* Bottom Row (.tourfoot) */}
          <div className="mt-auto flex items-end justify-between gap-2 border-t border-[#e8ebed] pt-5">
            <div>
              <small className="block text-[11px] leading-[1.4] text-[#68737b]">
                {t("from")}
              </small>
              <div className="flex items-baseline gap-1">
                {formattedPrice ? (
                  <>
                    <strong className="font-heading text-[26px] font-extrabold leading-[1.1] tracking-[-0.05em] text-[#3898b8]">
                      {formattedPrice}
                    </strong>
                    <span className="text-[11px] text-[#68737b]">
                      per rider
                    </span>
                  </>
                ) : (
                  <strong className="font-heading text-lg font-extrabold leading-tight text-[#3898b8]">
                    {t("contactForPrice")}
                  </strong>
                )}
              </div>
            </div>

            <div className="relative z-20 flex items-center gap-2">
              {/* Add to Cart Icon Button — only when bookable online */}
              {startingPrice > 0 && trip.tripTimes && trip.tripTimes.length > 0 ? (
                <button
                  type="button"
                  onClick={handleCartClick}
                  aria-label={t("checkAvailability")}
                  title={t("checkAvailability")}
                  className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer active:scale-95 ${
                    isInCart
                      ? "border-[#3898b8] bg-[#eef8fc] text-[#3898b8]"
                      : "border-[#e3e6e8] bg-white text-[#27323b] hover:border-[#3898b8] hover:bg-[#eef8fc] hover:text-[#3898b8]"
                  }`}
                >
                  <ShoppingCart size={17} />
                  {isInCart && (
                    <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#3898b8] ring-2 ring-white" />
                  )}
                </button>
              ) : null}

              {/* Book Now Link */}
              <Link
                href={tripUrl}
                onClick={seedTripCache}
                onMouseEnter={seedTripCache}
                style={{ color: "#ffffff" }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#3898b8] px-4 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#247a9a] active:scale-95 cursor-pointer"
              >
                <span>{t("bookNow")}</span>
                <span className="text-base leading-none" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Availability Modal Triggered from Card */}
      <AvailabilityModal
        trip={trip}
        isOpen={isAvailabilityOpen}
        onClose={() => setIsAvailabilityOpen(false)}
      />
    </>
  );
}
