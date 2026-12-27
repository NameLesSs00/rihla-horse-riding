"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ChevronRight, Home, ShoppingBag, ArrowRight } from "lucide-react";
import { CheckoutForm } from "@/src/features/checkout/components/checkout-form";
import { CheckoutSummary } from "@/src/features/checkout/components/checkout-summary";
import { useCartStore } from "@/src/store/use-cart-store";
import type { AppLocale } from "@/src/i18n/locales";
import { Reveal } from "@/src/shared/motion/reveal";

function CheckoutContent() {
  const { items } = useCartStore();
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CheckoutPage.empty");

  const [discountEuro, setDiscountEuro] = useState(0);

  if (items.length === 0) {
    return (
      <div className="flex min-h-[75vh] flex-col justify-center bg-[#fafbfc]">
        <Reveal className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border border-[#e3e6e8] bg-[#eef8fc] text-[#3898b8] shadow-xs">
            <ShoppingBag size={44} strokeWidth={1.75} />
          </div>

          <h1 className="mb-3 text-2xl font-extrabold text-[#27323b] sm:text-3xl">
            {t("title")}
          </h1>
          <p className="mb-8 max-w-md text-sm leading-relaxed text-[#68737b] sm:text-base">
            {t("description")}
          </p>

          <Link
            href={`/${locale}/trips`}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#3898b8] px-8 py-4 font-bold text-white shadow-lg shadow-[#3898b8]/20 transition-all hover:bg-[#247a9a] active:scale-[0.98]"
          >
            <span>{t("cta")}</span>
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafbfc] pb-24">
      {/* Top Breadcrumb Navigation */}
      <nav className="border-b border-[#e3e6e8] bg-white py-3.5" aria-label="Breadcrumb">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#68737b] sm:text-sm">
            <Link
              href="/"
              className="flex items-center gap-1.5 transition-colors hover:text-[#3898b8]"
            >
              <Home size={14} className="text-[#8c979f]" />
              <span>Home</span>
            </Link>
            
            <ChevronRight size={14} className="text-[#c4ccd1]" />
            
            <Link
              href={`/${locale}/cart`}
              className="transition-colors hover:text-[#3898b8]"
            >
              Cart
            </Link>
            
            <ChevronRight size={14} className="text-[#c4ccd1]" />

            <span className="font-semibold text-[#27323b]">
              Checkout
            </span>
          </div>

          <Link
            href={`/${locale}/cart`}
            className="text-xs font-semibold text-[#68737b] transition-colors hover:text-[#3898b8]"
          >
            ← Back to cart
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-8">
        {/* Title Header */}
        <Reveal className="mb-8 flex flex-col gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#3898b8]">
            Soul Horses Hurghada
          </span>
          <h1 className="text-2xl font-extrabold text-[#27323b] sm:text-3xl lg:text-4xl">
            Complete Your Booking
          </h1>
          <p className="text-sm text-[#68737b]">
            Share your details and preferred ride to confirm your booking.
          </p>
        </Reveal>

        {/* 2-Column Split */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          {/* Left Side: Form */}
          <Reveal className="min-w-0 flex-1">
            <CheckoutForm onDiscountChange={setDiscountEuro} />
          </Reveal>

          {/* Right Side: Sticky Summary */}
          <aside className="w-full lg:w-[400px] xl:w-[420px] shrink-0 lg:sticky lg:top-24">
            <Reveal delay={0.06}>
              <CheckoutSummary discountEuro={discountEuro} />
            </Reveal>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default function CheckoutPage() {
  return <CheckoutContent />;
}
