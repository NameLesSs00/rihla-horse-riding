"use client";

import { AppImage } from "@/src/shared/components/app-image";
import { X, CalendarDays, Clock, ArrowRight, ShieldCheck, Zap, Lock, ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { useCartStore } from "@/src/store/use-cart-store";
import { formatTripTimeRange } from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import type { AppLocale } from "@/src/i18n/locales";
import { Link } from "@/src/i18n/navigation";

const summaryCardContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const summaryCardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
};

const dateLocaleByLocale: Record<AppLocale, string> = {
  en: "en-GB",
};

export function CartSummary() {
  const { items, removeItem, getCartTotal } = useCartStore();
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CartPage.summary");
  const total = getCartTotal();

  if (items.length === 0) {
    return (
      <div className="flex w-full flex-col gap-4 rounded-[22px] border border-[#e3e6e8] bg-white p-6 shadow-[0_6px_24px_rgba(18,55,57,0.04)] lg:w-[380px] lg:p-7">
        <h2 className="font-heading text-lg font-bold text-[#27323b]">
          {t("title")}
        </h2>
        <p className="text-sm text-[#68737b]">{t("empty")}</p>
      </div>
    );
  }

  const currencyName = items[0]?.trip.currencyName || "EUR";

  return (
    <div className="flex w-full flex-col gap-6 rounded-[22px] border border-[#e3e6e8] bg-white p-6 shadow-[0_10px_30px_rgba(18,55,57,0.06)] sm:p-7 lg:w-[420px]">
      <div className="flex items-center justify-between border-b border-[#e3e6e8] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#eef8fc] text-[#3898b8]">
            <ShoppingBag size={17} />
          </div>
          <h2 className="font-heading text-lg font-extrabold text-[#27323b]">
            {t("title")}
          </h2>
        </div>
        <span className="rounded-full bg-[#eef8fc] px-2.5 py-0.5 text-xs font-bold text-[#3898b8]">
          {t("itemCount", { count: items.length })}
        </span>
      </div>

      {/* Mini tour cards */}
      <motion.div
        variants={summaryCardContainerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-3"
      >
        {items.map((item) => {
          const primaryImage =
            item.trip.images.find((img) => img.isPrimary) ??
            item.trip.images[0];
          const formattedDate = new Date(item.date).toLocaleDateString(
            dateLocaleByLocale[locale] || "en-GB",
            { day: "numeric", month: "short", year: "numeric" },
          );
          const timeRange = formatTripTimeRange(
            item.tripTime?.startTime,
            item.tripTime?.endTime,
          );

          return (
            <motion.div
              key={item.id}
              variants={summaryCardVariants}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#e3e6e8] bg-[#ffffff] p-3 transition-colors hover:bg-[#eef8fc]/50"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#e3e6e8] bg-[#fafbfc]">
                  <AppImage
                    src={primaryImage?.imageUrl}
                    alt={item.trip.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-xs font-bold text-[#27323b] sm:text-sm">
                    {item.trip.name}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#68737b]">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={11} className="text-[#3898b8]" />
                      {formattedDate}
                    </span>
                    {timeRange ? (
                      <span className="inline-flex items-center gap-1">
                        <Clock size={11} className="text-[#3898b8]" />
                        {timeRange}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={t("removeAria", { name: item.trip.name })}
                className="shrink-0 cursor-pointer p-1 text-[#68737b] transition-colors hover:text-rose-600"
              >
                <X size={15} />
              </button>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Pricing Breakdown */}
      <div className="flex flex-col gap-2.5 border-t border-[#e3e6e8] pt-2 text-xs sm:text-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-[#68737b]">
          {t("package")}
        </span>

        {items.map((item) => {
          const unitPrice = item.tripTime?.price ?? item.trip.adultPrice ?? 0;
          return (
            <div
              key={`breakdown-${item.id}`}
              className="flex items-center justify-between text-[#68737b]"
            >
              <span>
                {item.noPerson} {item.noPerson === 1 ? "rider" : "riders"} ×{" "}
                {unitPrice === 0
                  ? t("custom")
                  : formatPrice(unitPrice, item.trip.currencyName)}
              </span>
              <span className="font-semibold text-[#27323b]">
                {unitPrice === 0
                  ? t("custom")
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

      {/* Grand Total */}
      <div className="flex items-baseline justify-between">
        <div className="flex flex-col">
          <span className="text-base font-bold text-[#27323b]">
            {t("total")}
          </span>
          <span className="text-[11px] text-[#68737b]">
            {t("taxesIncluded")}
          </span>
        </div>
        <span className="font-heading text-2xl font-black text-[#3898b8]">
          {formatPrice(total, currencyName)}
        </span>
      </div>

      {/* Checkout Actions */}
      <div className="flex flex-col gap-3 pt-2">
        <Link
          href="/checkout"
          style={{ color: "#ffffff" }}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3898b8] py-4 text-center text-sm font-bold text-white shadow-lg shadow-[#3898b8]/20 transition-all hover:bg-[#247a9a] active:scale-[0.99] sm:text-base"
        >
          <span>{t("checkout")}</span>
          <ArrowRight size={17} />
        </Link>

        <Link
          href="/trips"
          className="text-center text-xs font-semibold text-[#68737b] transition-colors hover:text-[#3898b8]"
        >
          {t("continueExploring")}
        </Link>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-col gap-2 rounded-2xl border border-[#e3e6e8] bg-[#eef8fc]/70 p-4 text-xs text-[#27323b]">
        <div className="flex items-center gap-2">
          <Zap size={14} className="shrink-0 text-[#3898b8]" />
          <span>{t("trust.instantConfirmation")}</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className="shrink-0 text-[#3898b8]" />
          <span>{t("trust.freeCancellation")}</span>
        </div>
        <div className="flex items-center gap-2">
          <Lock size={14} className="shrink-0 text-[#3898b8]" />
          <span>{t("trust.secureCheckout")}</span>
        </div>
      </div>
    </div>
  );
}
