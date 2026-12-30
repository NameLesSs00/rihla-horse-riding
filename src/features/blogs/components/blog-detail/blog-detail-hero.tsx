"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock, ChevronRight, ZoomIn } from "lucide-react";
import { useTranslations } from "next-intl";

interface BlogDetailHeroProps {
  title: string;
  imageUrl?: string | null;
  readingTimeMinutes?: number;
  onImageClick?: () => void;
}

export function BlogDetailHero({
  title,
  imageUrl,
  readingTimeMinutes = 5,
  onImageClick,
}: BlogDetailHeroProps) {
  const t = useTranslations("BlogDetail");

  const heroImageSrc = imageUrl || "/rihla/hero-v3-desert.webp";

  return (
    <header className="w-full pt-6 sm:pt-8 lg:pt-10">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 sm:mb-5 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--color-muted)]"
        >
          <Link
            href="/"
            className="transition-colors hover:text-[var(--color-ocean)]"
          >
            {t("breadcrumb.home")}
          </Link>
          <ChevronRight size={14} className="text-[#e3e6e8]" />
          <Link
            href="/blogs"
            className="transition-colors hover:text-[var(--color-ocean)]"
          >
            {t("breadcrumb.blogs")}
          </Link>
          <ChevronRight size={14} className="text-[#e3e6e8]" />
          <span className="line-clamp-1 max-w-[260px] sm:max-w-[420px] text-[var(--color-deep-ocean)] font-semibold">
            {title}
          </span>
        </nav>

        {/* Article Headline */}
        <h1 className="max-w-[980px] text-2xl sm:text-4xl lg:text-[44px] font-black leading-[1.2] tracking-tight text-[var(--color-deep-ocean)]">
          {title}
        </h1>

        {/* Meta Line: Real Reading Time */}
        <div className="mt-4 mb-6 sm:mb-8 flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--color-muted)]">
          <Clock size={15} className="text-[var(--color-brand-orange)]" />
          <span>
            {readingTimeMinutes} {t("meta.minRead")}
          </span>
        </div>

        {/* Centerpiece Hero Photography Card — full image + click to zoom */}
        <button
          type="button"
          onClick={onImageClick}
          aria-label={`View full image: ${title}`}
          className="group relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-2 shadow-sm transition-colors hover:border-[#bde3f2] sm:rounded-3xl sm:p-3"
        >
          <Image
            src={heroImageSrc}
            alt={title}
            width={1400}
            height={900}
            priority
            unoptimized
            className="max-h-[540px] w-auto max-w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.01] sm:rounded-2xl"
          />
          <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#27323b]/80 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm backdrop-blur-xs transition-opacity group-hover:bg-[#3898b8]">
            <ZoomIn size={14} />
            <span>Zoom</span>
          </span>
        </button>
      </div>
    </header>
  );
}
