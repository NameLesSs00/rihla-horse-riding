"use client";

import { useState } from "react";
import { Clock, Calendar, ShieldCheck, Zap, Sparkles } from "lucide-react";
import {
  formatTripTimeRange,
  getTripStartingPrice,
  type Trip,
} from "@/src/features/tours/types/trip";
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
  const whatsappNumber =
    getSiteSetting(settings, "site.contact.whatsappNumber") || "201000000000";

  const startingPrice = getTripStartingPrice(trip);
  const hasTimeSlots = trip.tripTimes && trip.tripTimes.length > 0;
  const canBookOnline = hasTimeSlots && startingPrice > 0;

  const whatsappMessage = canBookOnline
    ? t("whatsappMessage", {
        brand: brandName ?? "Soul Horses Hurghada",
        trip: trip.name,
      })
    : `Hello ${brandName ?? "Soul Horses Hurghada"}! I'd like to ask about available times and the price per person for "${trip.name}".`;
  const whatsappHref =
    getWhatsAppUrl(whatsappNumber, whatsappMessage) ||
    `https://wa.me/201000000000?text=${encodeURIComponent(whatsappMessage)}`;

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
                {startingPrice <= 0
                  ? "Contact us for price"
                  : formatPrice(startingPrice, trip.currencyName)}
              </span>
              {startingPrice > 0 && (
                <span className="text-sm font-medium text-[#68737b]">
                  per rider
                </span>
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

          {/* Available Time Slots */}
          {hasTimeSlots ? (
            <div className="space-y-2 pt-1">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#68737b]">
                Available Time Slots
              </span>
              <div className="flex flex-col gap-2">
                {trip.tripTimes.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex items-center justify-between rounded-xl border border-[#eceff1] bg-[#fafbfc] px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-bold text-[#27323b]">
                      {formatTripTimeRange(slot.startTime, slot.endTime)}
                    </span>
                    <span className="font-extrabold text-[#3898b8]">
                      {formatPrice(slot.price, trip.currencyName)} / person
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#eceff1] bg-[#fafbfc] px-3.5 py-3 text-xs text-[#68737b]">
              No fixed time slots listed yet — inquire on WhatsApp for available
              times and price per person.
            </div>
          )}
        </div>

        {/* CTA Actions */}
        <div className="flex flex-col gap-3 pt-5">
          {canBookOnline ? (
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              style={{ color: "#ffffff" }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#3898b8] py-3.5 text-center text-sm font-bold shadow-[0_8px_20px_rgba(56,152,184,0.22)] transition-all hover:bg-[#247a9a] active:scale-[0.99] sm:text-base"
            >
              <Calendar size={18} />
              <span>{t("checkDatesAndBook")}</span>
            </button>
          ) : null}

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: canBookOnline ? "#15803d" : "#ffffff" }}
            className={
              canBookOnline
                ? "flex w-full items-center justify-center gap-2 rounded-2xl border border-[#25d366]/40 bg-[#f0fdf4] py-3 text-center text-sm font-bold transition-all hover:border-[#25d366] hover:bg-[#dcfce7]"
                : "flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3.5 text-center text-sm font-bold shadow-[0_8px_20px_rgba(37,211,102,0.25)] transition-all hover:bg-[#1ebe5d] sm:text-base"
            }
          >
            <WhatsAppIcon
              className={`size-4 ${canBookOnline ? "text-[#25D366]" : "text-white"}`}
            />
            <span>{canBookOnline ? t("inquireOnWhatsApp") : "Book via WhatsApp"}</span>
          </a>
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

export function MobileTripBookingBar({ trip }: TripBookingCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = useTranslations("TripsPage.single.bookingCard");
  const settings = useSiteSettings();
  const brandName = getSiteSetting(settings, "site.brand.name");
  const whatsappNumber =
    getSiteSetting(settings, "site.contact.whatsappNumber") || "201000000000";

  const startingPrice = getTripStartingPrice(trip);
  const hasTimeSlots = Boolean(trip.tripTimes && trip.tripTimes.length > 0);
  const canBookOnline = hasTimeSlots && startingPrice > 0;

  const whatsappMessage = canBookOnline
    ? t("whatsappMessage", {
        brand: brandName ?? "Soul Horses Hurghada",
        trip: trip.name,
      })
    : `Hello ${brandName ?? "Soul Horses Hurghada"}! I'd like to ask about available times and the price per person for "${trip.name}".`;
  const whatsappHref =
    getWhatsAppUrl(whatsappNumber, whatsappMessage) ||
    `https://wa.me/201000000000?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      <div className="mobile-booking-bar fixed inset-x-0 bottom-0 z-40 border-t border-[#e3e6e8] bg-white/95 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))] shadow-[0_-8px_28px_rgba(38,50,59,0.09)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-[640px] items-center justify-between gap-3">
          <div className="flex min-w-0 flex-col">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#68737b]">
              {canBookOnline ? t("startingFrom") : "Time & Price"}
            </span>
            {canBookOnline ? (
              <div className="flex items-baseline gap-1">
                <span className="font-heading truncate text-xl font-extrabold leading-tight text-[#27323b]">
                  {formatPrice(startingPrice, trip.currencyName)}
                </span>
                <span className="shrink-0 text-xs font-medium text-[#68737b]">
                  per rider
                </span>
              </div>
            ) : (
              <span className="font-heading truncate text-sm font-extrabold leading-tight text-[#27323b]">
                Query on WhatsApp
              </span>
            )}
          </div>

          {canBookOnline ? (
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              style={{ color: "#ffffff" }}
              className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#3898b8] px-6 text-sm font-bold text-white shadow-[0_6px_18px_rgba(56,152,184,0.28)] transition-all hover:bg-[#247a9a] active:scale-[0.98]"
            >
              <Calendar size={16} />
              <span>Book Now</span>
            </button>
          ) : (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#ffffff" }}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(37,211,102,0.28)] transition-all hover:bg-[#1ebe5d]"
            >
              <WhatsAppIcon className="size-4 text-white" />
              <span>Ask on WhatsApp</span>
            </a>
          )}
        </div>
      </div>

      {canBookOnline ? (
        <AvailabilityModal
          trip={trip}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      ) : null}
    </>
  );
}
