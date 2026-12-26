"use client";

import { Camera } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

import { Link } from "@/src/i18n/navigation";
import { useGalleryImagesQuery } from "@/src/features/gallery/api/get-gallery-images";
import { GalleryGrid } from "@/src/features/gallery/components/gallery-grid";
import { GalleryHero } from "@/src/features/gallery/components/gallery-hero";

function GallerySkeleton() {
  return (
    <div className="mb-16">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[4/3] animate-pulse rounded-[22px] border border-[#e3e6e8] bg-[#eef0f2]"
          />
        ))}
      </div>
    </div>
  );
}

export function GallerySection() {
  const { data: images, isLoading, isError } = useGalleryImagesQuery();
  const t = useTranslations("GalleryPage");
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#fafbfc]">
      <GalleryHero />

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
          <Link href="/" className="transition-colors hover:text-[#d54c36]">
            {t("breadcrumb.home")}
          </Link>
          <span className="text-[#c4ccd1]">/</span>
          <span style={{ color: "#d54c36" }}>
            {t("breadcrumb.gallery")}
          </span>
        </motion.nav>

        {isLoading && (
          <div role="status" aria-label={t("states.loading")}>
            <GallerySkeleton />
          </div>
        )}

        {isError && (
          <div className="rounded-[22px] border border-[#f5c7bf] bg-[#fff4f0] p-12 text-center">
            <p className="text-base font-bold text-[#b73d2b]">{t("states.error")}</p>
          </div>
        )}

        {images && images.length > 0 && <GalleryGrid images={images} />}

        {images && images.length === 0 && !isLoading && !isError && (
          <div className="mx-auto flex max-w-[540px] flex-col items-center rounded-[22px] border border-[#e3e6e8] bg-white px-6 py-14 text-center shadow-[0_10px_28px_rgba(38,50,59,0.05)]">
            <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-[#fff4f0] text-[#d54c36]">
              <Camera size={26} strokeWidth={1.9} />
            </span>
            <h2
              style={{ fontSize: "24px", lineHeight: 1.25 }}
              className="font-heading font-extrabold text-[#27323b]"
            >
              {t("states.empty")}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#68737b]">
              {t("states.emptyDescription")}
            </p>
            <Link
              href="/trips"
              style={{ color: "#ffffff" }}
              className="button mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#d54c36] px-6 py-2.5 text-sm font-bold transition-all hover:bg-[#b73d2b]"
            >
              <span>{t("states.exploreTours")}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
