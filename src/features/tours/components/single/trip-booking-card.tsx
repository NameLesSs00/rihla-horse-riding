"use client";

import { useState } from "react";
import { Clock, User, Users, Calendar, ShieldCheck, Zap, Sparkles } from "lucide-react";
import type { Trip } from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getSiteSetting,
  getWhatsAppUrl,
} from "@/src/shared/config/site-settings";
import { useLocale, useTranslations } from "next-intl";
import { formatTripDuration } from "@/src/features/tours/utils/format-trip-duration";
import { AvailabilityModal } from "./availability-modal";

interface TripBookingCardProps {
  trip: Trip;
}

export function TripBookingCard({ trip }: TripBookingCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const locale = useLocale();
  const t = useTranslations("TripsPage.single.bookingCard");
  const settings = useSiteSettings();
  const brandName = getSiteSetting(settings, "site.brand.name");
  const whatsappNumber = getSiteSetting(
    settings,
    "site.contact.whatsappNumber",
  );

  const whatsappMessage = t("whatsappMessage", {
    brand: brandName ?? "",
    trip: trip.name,
  });
  const whatsappHref = getWhatsAppUrl(whatsappNumber, whatsappMessage);

  return (
    <>
      <div className="rounded-3xl border border-[#e3e6e8] bg-white p-6 shadow-[0_10px_30px_rgba(38,50,59,0.06)] sm:p-7">
        {/* Pricing Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#eceff1] pb-5">
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-[#68737b]">
              {t("startingFrom")}
            </span>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-heading text-3xl font-extrabold tracking-tight text-[#27323b] sm:text-4xl">
                {trip.adultPrice === 0 ? t("contactUs") : formatPrice(trip.adultPrice, trip.currencyName)}
              </span>
              {trip.adultPrice > 0 && (
                <span className="text-sm font-medium text-[#68737b]">{t("perPerson")}</span>
              )}
            </div>
          </div>

          <div
            style={{ color: "#3898b8" }}
            className="shrink-0 rounded-full border border-[#bde3f2] bg-[#eef8fc] px-3 py-1 text-xs font-bold"
          >
            {t("bestPrice")}
          </div>
        </div>

        {/* Quick Specs summary */}
        <div className="flex flex-col gap-3.5 border-b border-[#eceff1] py-5 text-sm">
          {/* Duration */}
          <div className="flex items-center justify-between text-[#68737b]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#eef8fc] text-[#3898b8]">
                <Clock size={16} />
              </div>
              <span className="font-medium">{t("duration")}</span>
            </div>
            <span className="font-bold text-[#27323b]">
              {formatTripDuration(trip.durationValue, trip.durationTypeName, locale)}
            </span>
          </div>

          {/* Adult Price */}
          <div className="flex items-center justify-between text-[#68737b]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f5f6f7] text-[#68737b]">
                <User size={16} />
              </div>
              <span className="font-medium">{t("adultTicket")}</span>
            </div>
            <span className="font-bold text-[#27323b]">
              {trip.adultPrice === 0 ? t("contactUs") : `${formatPrice(trip.adultPrice, trip.currencyName)}`}
            </span>
          </div>

          {/* Child Price if available */}
          {trip.childPrice > 0 && (
            <div className="flex items-center justify-between text-[#68737b]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f5f6f7] text-[#68737b]">
                  <Users size={16} />
                </div>
                <span className="font-medium">{t("childTicket")}</span>
              </div>
              <span className="font-bold text-[#27323b]">
                {formatPrice(trip.childPrice, trip.currencyName)}
              </span>
            </div>
          )}

          {/* Available Days */}
          <div className="flex items-center justify-between text-[#68737b]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f5f6f7] text-[#68737b]">
                <Calendar size={16} />
              </div>
              <span className="font-medium">{t("availability")}</span>
            </div>
            <span className="font-bold text-[#27323b]">
              {trip.availableDays.length === 7
                ? t("daily")
                : t("daysPerWeek", { count: trip.availableDays.length })}
            </span>
          </div>
        </div>

        {/* CTA Actions */}
        <div className="flex flex-col gap-3 pt-5">
          {/* Main Book Now / Check Availability Button */}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            style={{ color: "#ffffff" }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#3898b8] py-3.5 text-center text-sm font-bold shadow-[0_8px_20px_rgba(56,152,184,0.22)] transition-all hover:bg-[#247a9a] active:scale-[0.99] sm:text-base"
          >
            <Calendar size={18} />
            <span>{t("checkDatesAndBook")}</span>
          </button>

          {/* WhatsApp Instant Inquiry */}
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#15803d" }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#25d366]/40 bg-[#f0fdf4] py-3 text-center text-sm font-bold transition-all hover:border-[#25d366] hover:bg-[#dcfce7]"
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              <span>{t("inquireOnWhatsApp")}</span>
            </a>
          ) : null}
        </div>

        {/* Guarantees List */}
        <div className="mt-5 flex flex-col gap-2.5 rounded-2xl border border-[#eceff1] bg-[#fafbfc] p-4 text-xs text-[#68737b]">
          <div className="flex items-center gap-2.5">
            <Zap size={14} className="shrink-0 text-[#3898b8]" />
            <span>{t("instantConfirmation")}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck size={14} className="shrink-0 text-[#3898b8]" />
            <span>{t("freeCancellation")}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Sparkles size={14} className="shrink-0 text-[#3898b8]" />
            <span>{t("bestPriceGuarantee")}</span>
          </div>
        </div>
      </div>

      <AvailabilityModal
        trip={trip}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
