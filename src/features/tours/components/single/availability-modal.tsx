"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { AppImage } from "@/src/shared/components/app-image";
import { useRouter } from "@/src/i18n/navigation";
import { useTranslations } from "next-intl";
import { X, Clock, ShoppingCart, ArrowRight, Check, MapPin } from "lucide-react";
import {
  formatTripTimeRange,
  getTripStartingPrice,
  type Trip,
  type TripTime,
} from "@/src/features/tours/types/trip";
import { useCartStore } from "@/src/store/use-cart-store";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { AvailabilityDatePicker } from "./availability-date-picker";
import { QuantitySelector } from "./quantity-selector";
import { BookingSummary } from "./booking-summary";

interface AvailabilityModalProps {
  trip: Trip;
  isOpen: boolean;
  onClose: () => void;
}

export function AvailabilityModal({
  trip,
  isOpen,
  onClose,
}: AvailabilityModalProps) {
  const tripTimes = trip.tripTimes ?? [];
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeId, setSelectedTimeId] = useState<number | null>(
    tripTimes[0]?.id ?? null,
  );
  const [noPerson, setNoPerson] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const router = useRouter();
  const t = useTranslations("TripsPage.bookingModal");
  const addItem = useCartStore((state) => state.addItem);

  const primaryImage =
    trip.images.find((img) => img.isPrimary) ?? trip.images[0];

  const selectedTime: TripTime | null =
    tripTimes.find((slot) => slot.id === selectedTimeId) ??
    tripTimes[0] ??
    null;

  const startingPrice = getTripStartingPrice(trip);
  const canBook = Boolean(selectedDate && selectedTime);

  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverscroll = document.body.style.overscrollBehavior;
    const prevHtmlOverscroll = document.documentElement.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";
    document.documentElement.style.overscrollBehavior = "none";

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overscrollBehavior = prevBodyOverscroll;
      document.documentElement.style.overscrollBehavior = prevHtmlOverscroll;
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const buildDateStr = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleClose = () => {
    setSelectedDate(null);
    setSelectedTimeId(tripTimes[0]?.id ?? null);
    setNoPerson(1);
    setIsAdded(false);
    onClose();
  };

  const handleAddToCart = () => {
    if (!selectedDate || !selectedTime) return;
    const dateStr = buildDateStr(selectedDate);

    addItem({
      id: `${trip.id}-${dateStr}-${selectedTime.id}`,
      trip,
      date: dateStr,
      tripTime: selectedTime,
      noPerson,
    });

    setIsAdded(true);
    setTimeout(() => {
      handleClose();
    }, 900);
  };

  const handleProceedToCheckout = () => {
    if (!selectedDate || !selectedTime) return;
    const dateStr = buildDateStr(selectedDate);

    addItem({
      id: `${trip.id}-${dateStr}-${selectedTime.id}`,
      trip,
      date: dateStr,
      tripTime: selectedTime,
      noPerson,
    });

    handleClose();
    router.push("/checkout");
  };

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center overflow-hidden overscroll-none bg-[#20303b]/60 backdrop-blur-[4px] animate-in fade-in duration-200 sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      onTouchMove={(e) => {
        if (e.target === e.currentTarget) e.preventDefault();
      }}
    >
      {/* Modal Card */}
      <div className="relative flex max-h-[92dvh] w-full flex-col overflow-hidden overscroll-contain rounded-t-[28px] border border-[#e3e6e8] bg-white text-[#27323b] shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:max-h-[88vh] sm:max-w-[940px] sm:rounded-[28px]">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-[#eceff1] bg-white px-6 py-4">
          <div className="flex min-w-0 items-center gap-3.5 pr-4">
            <div className="relative hidden h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#e3e6e8] bg-[#f5f6f7] sm:block">
              <AppImage
                src={primaryImage?.imageUrl}
                alt={trip.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <h2
                style={{ fontSize: "18px", lineHeight: 1.25, letterSpacing: "-0.02em" }}
                className="truncate font-extrabold text-[#27323b]"
              >
                {trip.name}
              </h2>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-[#68737b]">
                <span className="flex items-center gap-1 font-semibold text-[#3898b8]">
                  <MapPin size={12} />
                  <span>{trip.destinationInfo?.name || "Hurghada"}</span>
                </span>
                <span>•</span>
                <span className="font-semibold text-[#27323b]">
                  {startingPrice > 0
                    ? t("fromPerPerson", {
                        price: formatPrice(startingPrice, trip.currencyName),
                      })
                    : t("contactUs")}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f1f3f4] text-[#27323b] transition-colors hover:bg-[#e3e6e8]"
            aria-label={t("close")}
          >
            <X size={18} />
          </button>
        </div>

        {/* Inner Content Grid */}
        <div className="flex flex-1 flex-col overflow-y-auto overscroll-contain lg:flex-row lg:overflow-hidden">
          {/* Left Column: Step 1 (Date), Step 2 (Time Slot), Step 3 (Riders) */}
          <div className="flex flex-1 flex-col gap-6 overflow-y-auto overscroll-contain p-5 sm:p-7 lg:pr-6">
            {/* Step 1: Calendar */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3898b8] text-xs font-bold text-white shadow-xs">
                  1
                </span>
                <h3
                  style={{ fontSize: "16px", lineHeight: 1.3 }}
                  className="font-bold text-[#27323b]"
                >
                  {t("selectDepartureDate")}
                </h3>
              </div>

              <div className="rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-4 sm:p-5">
                <AvailabilityDatePicker
                  selectedDate={selectedDate}
                  onDateSelect={(date) => setSelectedDate(date)}
                />
              </div>
            </div>

            {/* Step 2: Time Slot */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3898b8] text-xs font-bold text-white shadow-xs">
                  2
                </span>
                <h3
                  style={{ fontSize: "16px", lineHeight: 1.3 }}
                  className="font-bold text-[#27323b]"
                >
                  Choose a time slot
                </h3>
              </div>

              {tripTimes.length === 0 ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-800">
                  No time slots are configured for this ride yet. Please contact
                  us on WhatsApp to arrange your booking.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {tripTimes.map((slot) => {
                    const isSelected = selectedTime?.id === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedTimeId(slot.id)}
                        className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                          isSelected
                            ? "border-[#3898b8] bg-[#eef8fc] ring-2 ring-[#3898b8]/20"
                            : "border-[#e3e6e8] bg-[#fafbfc] hover:border-[#bde3f2] hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Clock
                            size={16}
                            className={
                              isSelected ? "text-[#3898b8]" : "text-[#68737b]"
                            }
                          />
                          <span className="text-sm font-bold text-[#27323b]">
                            {formatTripTimeRange(slot.startTime, slot.endTime)}
                          </span>
                        </div>
                        <span className="text-sm font-extrabold text-[#3898b8]">
                          {formatPrice(slot.price, trip.currencyName)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Step 3: Number of Riders */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3898b8] text-xs font-bold text-white shadow-xs">
                    3
                  </span>
                  <h3
                    style={{ fontSize: "16px", lineHeight: 1.3 }}
                    className="font-bold text-[#27323b]"
                  >
                    {t("selectTravelers")}
                  </h3>
                </div>
                <span className="text-xs text-[#68737b]">
                  {t("maxGuests", { count: 50 })}
                </span>
              </div>

              <QuantitySelector
                label="Riders / Persons"
                sublabel="Price per person for selected time slot"
                unitPrice={selectedTime?.price ?? startingPrice}
                currency={trip.currencyName}
                count={noPerson}
                min={1}
                max={50}
                onIncrement={() => setNoPerson((prev) => Math.min(50, prev + 1))}
                onDecrement={() => setNoPerson((prev) => Math.max(1, prev - 1))}
              />
            </div>

            {/* Mobile Summary & Action Bar */}
            <div className="flex flex-col gap-4 pt-2 lg:hidden">
              <BookingSummary
                trip={trip}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                noPerson={noPerson}
              />

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  disabled={!canBook}
                  onClick={handleProceedToCheckout}
                  style={{ color: "#ffffff" }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#3898b8] py-3.5 text-center text-sm font-bold shadow-[0_6px_18px_rgba(56,152,184,0.22)] transition-all hover:bg-[#247a9a] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>{t("proceedToCheckout")}</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  disabled={!canBook || isAdded}
                  onClick={handleAddToCart}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#27323b] bg-white py-3 text-center text-sm font-bold text-[#27323b] transition-all hover:bg-[#fafbfc] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isAdded ? (
                    <>
                      <Check size={16} className="text-emerald-600" />
                      <span className="text-emerald-600">{t("addedToCart")}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={16} />
                      <span>{t("addToCart")}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Desktop Summary Sidebar */}
          <div className="hidden w-full max-w-[340px] shrink-0 flex-col justify-between gap-5 overflow-y-auto border-l border-[#eceff1] bg-white p-6 sm:p-7 lg:flex">
            <BookingSummary
              trip={trip}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              noPerson={noPerson}
            />

            <div className="mt-auto flex flex-col gap-3">
              <button
                type="button"
                disabled={!canBook}
                onClick={handleProceedToCheckout}
                style={{ color: "#ffffff" }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#3898b8] py-3.5 text-center text-sm font-bold shadow-[0_6px_18px_rgba(56,152,184,0.22)] transition-all hover:bg-[#247a9a] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>{t("proceedToCheckout")}</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                disabled={!canBook || isAdded}
                onClick={handleAddToCart}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#27323b] bg-white py-3 text-center text-sm font-bold text-[#27323b] transition-all hover:bg-[#fafbfc] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isAdded ? (
                  <>
                    <Check size={16} className="text-emerald-600" />
                    <span className="text-emerald-600">{t("addedToCart")}</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    <span>{t("addToCart")}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
