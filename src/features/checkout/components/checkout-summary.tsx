"use client";

import { CalendarDays, Clock, Users, ShieldCheck, Zap, Lock, ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { formatTripTimeRange } from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { useCartStore } from "@/src/store/use-cart-store";
import { AppImage } from "@/src/shared/components/app-image";
import type { AppLocale } from "@/src/i18n/locales";

interface CheckoutSummaryProps {
  discountEuro: number;
}

const dateLocaleByLocale: Record<AppLocale, string> = {
  en: "en-GB",
};

export function CheckoutSummary({ discountEuro }: CheckoutSummaryProps) {
  const { items, getCartTotal } = useCartStore();
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CheckoutPage.summary");

  if (items.length === 0) {
    return (
      <div className="flex w-full flex-col gap-4 rounded-3xl border border-[#e3e6e8] bg-white p-6 shadow-xs lg:w-[380px] lg:p-7">
        <p className="text-sm text-[var(--color-muted)]">{t("empty")}</p>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const finalTotal = Math.max(0, subtotal - discountEuro);
  const currencyName = items[0]?.trip.currencyName || "EUR";

  return (
    <div className="flex w-full flex-col gap-6 rounded-3xl border border-[#e3e6e8] bg-white p-6 shadow-[0_8px_30px_rgba(6,62,66,0.08)] sm:p-7 lg:w-[400px] xl:w-[420px]">
      <div className="flex items-center justify-between border-b border-[#e3e6e8] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#eef8fc] text-[var(--color-ocean)]">
            <ShoppingBag size={17} />
          </div>
          <h2 className="text-lg font-extrabold text-[var(--color-deep-ocean)]">
            {t("title")}
          </h2>
        </div>
        <span className="rounded-full bg-[#eef8fc] px-2.5 py-0.5 text-xs font-bold text-[var(--color-ocean)]">
          {items.length} {items.length === 1 ? "tour" : "tours"}
        </span>
      </div>

      {/* Tour Items Preview */}
      <div className="flex flex-col gap-3.5">
        {items.map((item) => {
          const primaryImage =
            item.trip.images.find((img) => img.isPrimary) ??
            item.trip.images[0];

          const [year, month, day] = item.date.split("-").map(Number);
          const localDate = new Date(year, month - 1, day);
          const formattedDate = localDate.toLocaleDateString(
            dateLocaleByLocale[locale] || "en-GB",
            { day: "numeric", month: "short", year: "numeric" },
          );
          const timeRange = formatTripTimeRange(
            item.tripTime?.startTime,
            item.tripTime?.endTime,
          );

          return (
            <div
              key={item.id}
              className="flex items-start gap-3 rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-3"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#e3e6e8] bg-[#eef8fc]">
                <AppImage
                  src={primaryImage?.imageUrl}
                  alt={item.trip.name}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h3 className="line-clamp-1 text-xs font-bold text-[var(--color-deep-ocean)] sm:text-sm">
                  {item.trip.name}
                </h3>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[var(--color-muted)]">
                  <div className="flex items-center gap-1">
                    <CalendarDays size={12} className="text-[var(--color-ocean)]" />
                    <span>{formattedDate}</span>
                  </div>
                  {timeRange ? (
                    <div className="flex items-center gap-1">
                      <Clock size={12} className="text-[var(--color-ocean)]" />
                      <span>{timeRange}</span>
                    </div>
                  ) : null}
                  <div className="flex items-center gap-1">
                    <Users size={12} className="text-[#a86300]" />
                    <span>
                      {item.noPerson}{" "}
                      {item.noPerson === 1 ? "rider" : "riders"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Item Price Calculation */}
      <div className="flex flex-col gap-2.5 border-t border-[#e3e6e8] pt-2 text-xs sm:text-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
          {t("package")}
        </span>

        {items.map((item) => {
          const unitPrice = item.tripTime?.price ?? item.trip.adultPrice ?? 0;
          return (
            <div
              key={`breakdown-${item.id}`}
              className="flex items-center justify-between text-[var(--color-muted)]"
            >
              <span>
                {item.noPerson} {item.noPerson === 1 ? "rider" : "riders"} ×{" "}
                {unitPrice === 0
                  ? "Custom"
                  : formatPrice(unitPrice, item.trip.currencyName)}
              </span>
              <span className="font-semibold text-[var(--color-deep-ocean)]">
                {unitPrice === 0
                  ? "Custom"
                  : formatPrice(
                      item.noPerson * unitPrice,
                      item.trip.currencyName,
                    )}
              </span>
            </div>
          );
        })}
      </div>

      <div className="h-px w-full bg-[#e3e6e8]" />

      {/* Subtotal, Discount & Grand Total */}
      <div className="flex flex-col gap-2 text-sm">
        <div className="flex items-center justify-between text-[var(--color-muted)]">
          <span>{t("subtotal")}</span>
          <span className="font-bold text-[var(--color-deep-ocean)]">
            {formatPrice(subtotal, currencyName)}
          </span>
        </div>

        {discountEuro > 0 && (
          <div className="flex items-center justify-between font-semibold text-rose-500">
            <span>{t("discount")}</span>
            <span>- {formatPrice(discountEuro, currencyName)}</span>
          </div>
        )}

        <div className="flex items-baseline justify-between border-t border-[#e3e6e8] pt-2">
          <div className="flex flex-col">
            <span className="text-base font-extrabold text-[var(--color-deep-ocean)]">
              {t("total")}
            </span>
            <span className="text-[11px] text-[var(--color-muted)]">
              All local fees included
            </span>
          </div>
          <span className="text-2xl font-black text-emerald-600">
            {formatPrice(finalTotal, currencyName)}
          </span>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-col gap-2 rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-4 text-xs text-[var(--color-muted)]">
        <div className="flex items-center gap-2">
          <Zap size={14} className="shrink-0 text-[var(--color-brand-orange)]" />
          <span>Instant reservation confirmation</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className="shrink-0 text-emerald-600" />
          <span>Free cancellation up to 24h prior</span>
        </div>
        <div className="flex items-center gap-2">
          <Lock size={14} className="shrink-0 text-[var(--color-ocean)]" />
          <span>Pay later upon hotel pickup</span>
        </div>
      </div>
    </div>
  );
}
