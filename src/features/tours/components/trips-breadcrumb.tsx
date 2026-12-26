"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/src/i18n/navigation";

export function TripsBreadcrumb() {
  const t = useTranslations("TripsPage.breadcrumb");
  
  return (
    <nav
      aria-label={t("ariaLabel")}
      className="mb-8 sm:mb-12 flex items-center justify-center text-xs sm:text-sm font-medium text-[#68737b]"
    >
      <Link
        href="/"
        className="transition-colors hover:text-[#d54c36]"
      >
        {t("home")}
      </Link>
      <span className="mx-2 text-[#c4ccd1]">/</span>
      <span className="font-semibold text-[#d54c36]">{t("explore")}</span>
    </nav>
  );
}
