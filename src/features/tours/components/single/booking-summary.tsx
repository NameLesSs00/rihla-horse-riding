import { AppImage } from "@/src/shared/components/app-image";
import { CalendarDays, Clock, AlertCircle, ShieldCheck, Zap } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  formatTripTimeRange,
  getTripStartingPrice,
  type Trip,
  type TripTime,
} from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";

interface BookingSummaryProps {
  trip: Trip;
  selectedDate: Date | null;
  selectedTime: TripTime | null;
  noPerson: number;
}

export function BookingSummary({
  trip,
  selectedDate,
  selectedTime,
  noPerson,
}: BookingSummaryProps) {
  const locale = useLocale();
  const t = useTranslations("TripsPage.bookingModal.summary");
  const bookingT = useTranslations("TripsPage.bookingModal");
  const primaryImage =
    trip.images.find((img) => img.isPrimary) ?? trip.images[0];

  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString(locale, {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const unitPrice = selectedTime?.price ?? getTripStartingPrice(trip);
  const total = noPerson * unitPrice;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-5">
      <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--color-muted)]">
        {t("title")}
      </h3>

      {/* Trip card row */}
      <div className="flex items-start gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#e3e6e8] bg-[#eef8fc] shadow-xs">
          <AppImage
            src={primaryImage?.imageUrl}
            alt={trip.name}
            fill
            className="object-cover"
            sizes="56px"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="line-clamp-2 text-sm font-bold leading-snug text-[var(--color-deep-ocean)]">
            {trip.name}
          </p>
          <span className="text-xs font-medium text-[var(--color-muted)]">
            {trip.destinationInfo?.name || "Hurghada"}
          </span>
        </div>
      </div>

      {/* Date banner */}
      {formattedDate ? (
        <div className="flex items-center gap-2 rounded-xl border border-[#e3e6e8] bg-[#eef8fc] px-3.5 py-2 text-xs font-bold text-[var(--color-ocean)]">
          <CalendarDays size={14} className="shrink-0" />
          <span>{formattedDate}</span>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border border-amber-200/70 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
          <AlertCircle size={14} className="shrink-0" />
          <span>{t("selectDate")}</span>
        </div>
      )}

      {/* Time Slot banner */}
      {selectedTime ? (
        <div className="flex items-center gap-2 rounded-xl border border-[#e3e6e8] bg-white px-3.5 py-2 text-xs font-bold text-[var(--color-deep-ocean)]">
          <Clock size={14} className="shrink-0 text-[var(--color-ocean)]" />
          <span>
            {formatTripTimeRange(selectedTime.startTime, selectedTime.endTime)}
          </span>
        </div>
      ) : null}

      {/* Package lines */}
      <div className="flex flex-col gap-2 pt-1">
        <div className="flex items-center justify-between text-xs text-[var(--color-muted)] sm:text-sm">
          <span>
            {noPerson} {noPerson === 1 ? "person" : "persons"} ×{" "}
            {unitPrice === 0
              ? t("freeCustom")
              : formatPrice(unitPrice, trip.currencyName)}
          </span>
          <span className="font-bold text-[var(--color-deep-ocean)]">
            {unitPrice === 0
              ? bookingT("contactUs")
              : formatPrice(total, trip.currencyName)}
          </span>
        </div>
      </div>

      <div className="h-px w-full bg-[#e3e6e8]" />

      {/* Total */}
      <div className="flex items-baseline justify-between">
        <span className="font-bold text-[var(--color-deep-ocean)]">
          {t("totalDue")}
        </span>
        <div className="flex flex-col items-end">
          <span className="text-xl font-black text-emerald-600">
            {unitPrice === 0
              ? bookingT("contactUs")
              : formatPrice(total, trip.currencyName)}
          </span>
          <span className="text-[10px] text-[var(--color-muted)]">
            {t("taxesFees")}
          </span>
        </div>
      </div>

      {/* Trust badges */}
      <div className="flex flex-col gap-1.5 border-t border-[#e3e6e8] pt-2 text-[11px] text-[var(--color-muted)]">
        <div className="flex items-center gap-1.5">
          <Zap size={12} className="shrink-0 text-[var(--color-brand-orange)]" />
          <span>{t("instantConfirmation")}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={12} className="shrink-0 text-emerald-600" />
          <span>{t("freeCancellation")}</span>
        </div>
      </div>
    </div>
  );
}
