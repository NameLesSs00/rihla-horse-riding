"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";

export function ContactBreadcrumb() {
  const t = useTranslations("ContactPage.breadcrumb");

  return (
    <nav
      aria-label={t("ariaLabel")}
      className="mb-8 flex items-center gap-2 text-xs font-semibold text-[#68737b] sm:mb-10 sm:text-sm"
    >
      <Link href="/" className="transition-colors hover:text-[#d54c36]">
        {t("home")}
      </Link>
      <span aria-hidden="true" className="text-[#c4ccd1]">
        /
      </span>
      <span aria-current="page" className="text-[#d54c36]">
        {t("contact")}
      </span>
    </nav>
  );
}
