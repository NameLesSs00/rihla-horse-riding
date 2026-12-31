"use client";

import { MapPin, Clock, Calendar, Compass, ShieldCheck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  formatTripTimeRange,
  type Trip,
} from "@/src/features/tours/types/trip";
import { formatTripDuration } from "@/src/features/tours/utils/format-trip-duration";

interface TripQuickInfoProps {
  trip: Trip;
}

export function TripQuickInfo({ trip }: TripQuickInfoProps) {
  const locale = useLocale();
  const t = useTranslations("TripsPage.single.quickInfo");
  const destinationName = trip.destinationInfo?.name || t("defaultDestination");

  const categoryLabel =
    trip.subTripType?.tripTypeName &&
    trip.subTripType?.name &&
    trip.subTripType.tripTypeName.toLowerCase() !==
      trip.subTripType.name.toLowerCase()
      ? `${trip.subTripType.tripTypeName} · ${trip.subTripType.name}`
      : trip.subTripType?.name ||
        trip.subTripType?.tripTypeName ||
        t("defaultTourType");

  const timeSlotsLabel =
    trip.tripTimes && trip.tripTimes.length > 0
      ? trip.tripTimes
          .slice(0, 2)
          .map((slot) => formatTripTimeRange(slot.startTime, slot.endTime))
          .join(", ") +
        (trip.tripTimes.length > 2 ? ` (+${trip.tripTimes.length - 2})` : "")
      : "On request";

  const items = [
    {
      label: t("destination"),
      value: `${destinationName}, ${t("country")}`,
      icon: MapPin,
      bgColor: "bg-[#eef8fc]",
      textColor: "text-[var(--color-ocean)]",
    },
    {
      label: t("duration"),
      value: formatTripDuration(trip.durationValue, trip.durationTypeName, locale),
      icon: Clock,
      bgColor: "bg-[#fff4e4]",
      textColor: "text-[#a86300]",
    },
    {
      label: t("tourType"),
      value: categoryLabel,
      icon: Compass,
      bgColor: "bg-[#eef8fc]",
      textColor: "text-[var(--color-ocean)]",
    },
    {
      label: "Time Slots",
      value: timeSlotsLabel,
      icon: Calendar,
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-600",
    },
  ];

  return (
    <section className="rounded-3xl border border-[#e3e6e8] bg-white p-6 shadow-[0_4px_25px_rgba(6,62,66,0.04)] sm:p-8">
      <div className="mb-6 flex items-center gap-3 border-b border-[#e3e6e8] pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef8fc] text-[var(--color-ocean)]">
          <ShieldCheck size={18} />
        </div>
        <h2 className="text-xl font-bold text-[var(--color-deep-ocean)] sm:text-2xl">
          {t("title")}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-start gap-3.5 rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-4 transition-all hover:bg-white hover:shadow-sm"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.bgColor} ${item.textColor}`}
              >
                <Icon size={19} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  {item.label}
                </span>
                <span className="mt-1 text-sm font-bold leading-snug text-[var(--color-deep-ocean)]">
                  {item.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
