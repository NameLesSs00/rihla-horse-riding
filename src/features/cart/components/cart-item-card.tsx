"use client";

import { AppImage } from "@/src/shared/components/app-image";
import { Trash2, MapPin, CalendarDays, Users, Clock } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/src/i18n/navigation";

import type { CartItem } from "@/src/store/use-cart-store";
import { formatTripTimeRange } from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { generateTripSlug } from "@/src/features/tours/utils/slugify";
import type { AppLocale } from "@/src/i18n/locales";

interface CartItemCardProps {
  item: CartItem;
  onRemove: (id: string) => void;
}

const dateLocaleByLocale: Record<AppLocale, string> = {
  en: "en-GB",
};

export function CartItemCard({ item, onRemove }: CartItemCardProps) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CartPage.item");
  const primaryImage =
    item.trip.images.find((img) => img.isPrimary) ?? item.trip.images[0];

  const [year, month, day] = item.date.split("-").map(Number);
  const localDate = new Date(year, month - 1, day);
  const formattedDate = localDate.toLocaleDateString(
    dateLocaleByLocale[locale] || "en-GB",
    {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );

  const unitPrice = item.tripTime?.price ?? item.trip.adultPrice ?? 0;
  const total = item.noPerson * unitPrice;
  const timeRange = formatTripTimeRange(
    item.tripTime?.startTime,
    item.tripTime?.endTime,
  );

  const tripUrl = `/trips/${generateTripSlug(item.trip.id, item.trip.name)}`;
  const destinationName =
    item.trip.destinationInfo?.name ||
    item.trip.destination ||
    t("defaultDestination");

  return (
    <div className="flex flex-col gap-4 rounded-[22px] border border-[#e3e6e8] bg-white p-5 shadow-[0_6px_24px_rgba(18,55,57,0.04)] transition-all hover:shadow-[0_12px_32px_rgba(18,55,57,0.08)] sm:flex-row sm:gap-6 sm:p-6">
      {/* Thumbnail Image */}
      <Link
        href={tripUrl}
        className="group relative h-48 w-full shrink-0 overflow-hidden rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] sm:h-44 sm:w-48 lg:w-56"
      >
        <AppImage
          src={primaryImage?.imageUrl}
          alt={item.trip.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, 224px"
        />
      </Link>

      {/* Content Area */}
      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1.5">
            <Link
              href={tripUrl}
              className="font-heading line-clamp-2 text-lg font-bold leading-snug text-[#27323b] transition-colors hover:text-[#3898b8] sm:text-xl"
            >
              {item.trip.name}
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#e3e6e8] bg-[#eef8fc] px-2.5 py-1 font-semibold text-[#3898b8]">
                <MapPin size={11} />
                <span>{destinationName}</span>
              </span>

              {item.trip.durationValue > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#e3e6e8] bg-[#fafbfc] px-2.5 py-1 font-semibold text-[#27323b]">
                  <Clock size={11} />
                  <span>
                    {item.trip.durationValue} {item.trip.durationTypeName}
                  </span>
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label={t("removeAria", { name: item.trip.name })}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#e3e6e8] bg-white px-3 py-1.5 text-xs font-semibold text-[#68737b] shadow-2xs transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 size={13} />
            <span className="hidden sm:inline">{t("remove")}</span>
          </button>
        </div>

        {/* Departure Date, Time Slot & Riders */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#e3e6e8] py-2 text-xs text-[#68737b] sm:text-sm">
          <div className="flex items-center gap-1.5 font-medium">
            <CalendarDays size={15} className="text-[#3898b8]" />
            <span>{formattedDate}</span>
          </div>

          {timeRange ? (
            <>
              <span className="text-[#e3e6e8]">•</span>
              <div className="flex items-center gap-1.5 font-medium">
                <Clock size={15} className="text-[#3898b8]" />
                <span>{timeRange}</span>
              </div>
            </>
          ) : null}

          <span className="text-[#e3e6e8]">•</span>

          <div className="flex items-center gap-1.5 font-medium">
            <Users size={15} className="text-[#3898b8]" />
            <span>
              {item.noPerson} {item.noPerson === 1 ? "rider" : "riders"}
            </span>
          </div>
        </div>

        {/* Pricing & Subtotal */}
        <div className="flex items-baseline justify-between gap-3 pt-1 sm:justify-end">
          <span className="text-xs text-[#68737b]">
            {unitPrice === 0
              ? t("customPricing")
              : `${formatPrice(unitPrice, item.trip.currencyName)} ${t("perPerson")}`}
          </span>

          <span className="font-heading text-2xl font-black text-[#3898b8]">
            {unitPrice === 0
              ? t("contactUs")
              : formatPrice(total, item.trip.currencyName)}
          </span>
        </div>
      </div>
    </div>
  );
}
