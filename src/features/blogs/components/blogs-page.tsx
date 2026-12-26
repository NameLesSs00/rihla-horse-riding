"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/src/i18n/navigation";

import { BlogsGrid } from "./blogs-grid";
import { BlogsHero } from "./blogs-hero";

export function BlogsPage() {
  const t = useTranslations("BlogsPage");
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#fafbfc]">
      <BlogsHero />

      <section className="wrap py-10 sm:py-14 lg:py-16">
        {/* Breadcrumb Navigation */}
        <motion.nav
          aria-label={t("breadcrumb.ariaLabel")}
          className="mb-8 flex items-center gap-2 text-xs font-semibold text-[#68737b] sm:mb-10 sm:text-sm"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <Link
            href="/"
            className="transition-colors hover:text-[#d54c36]"
          >
            {t("breadcrumb.home")}
          </Link>
          <span className="text-[#c4ccd1]">/</span>
          <span style={{ color: "#d54c36" }}>{t("breadcrumb.blogs")}</span>
        </motion.nav>

        {/* Blog Cards Grid */}
        <BlogsGrid />
      </section>
    </div>
  );
}
