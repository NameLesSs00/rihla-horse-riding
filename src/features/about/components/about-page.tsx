"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Compass, Euro, HeartHandshake, ShieldCheck } from "lucide-react";
import { Link } from "@/src/i18n/navigation";
import {
  heroContainerVariants,
  heroItemVariants,
} from "@/src/shared/motion/motion-config";

export function AboutPage() {
  const t = useTranslations("AboutPage");
  const ctaT = useTranslations("Cta");
  const storyFeatures = [
    {
      icon: Compass,
      title: t("company.features.localKnowledge.title"),
      description: t("company.features.localKnowledge.description"),
    },
    {
      icon: Euro,
      title: t("company.features.clearPrices.title"),
      description: t("company.features.clearPrices.description"),
    },
    {
      icon: ShieldCheck,
      title: t("company.features.easyPlanning.title"),
      description: t("company.features.easyPlanning.description"),
    },
    {
      icon: HeartHandshake,
      title: t("company.features.personalSupport.title"),
      description: t("company.features.personalSupport.description"),
    },
  ];

  return (
    <div className="bg-white text-[#27323b]">
      {/* ─── 1. Hero Banner ─── */}
      <section className="relative h-[380px] w-full overflow-hidden sm:h-[460px] lg:h-[520px]">
        <Image
          src="/rihla/hero-v3-desert.webp"
          alt={t("hero.imageAlt")}
          fill
          priority
          className="object-cover object-[center_18%]"
          sizes="100vw"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.94)_35%,rgba(255,255,255,0.72)_58%,rgba(255,255,255,0.18)_78%,transparent_95%)]"
        />

        <div className="absolute inset-0 mx-auto flex w-full max-w-[1392px] flex-col justify-center px-5 sm:px-8 lg:px-12">
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="show"
            className="max-w-[720px] text-left"
          >
            <motion.div variants={heroItemVariants} className="label">
              {t("hero.subtitle")}
            </motion.div>
            <motion.h1
              variants={heroItemVariants}
              className="font-heading text-2xl sm:text-4xl lg:text-[50px] font-extrabold leading-[1.12] tracking-tight text-[#1b242c]"
            >
              {t("hero.title")}
            </motion.h1>

            <motion.p
              variants={heroItemVariants}
              className="mt-3.5 max-w-[580px] text-sm font-medium leading-relaxed text-[#3d4a54] sm:text-base lg:text-lg"
            >
              {t("hero.description")}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ─── 2. Breadcrumb + Our Story Split ─── */}
      <section className="wrap py-10 sm:py-16 lg:py-20">
        <nav
          aria-label={t("breadcrumb.ariaLabel")}
          className="mb-10 flex items-center gap-2 text-xs font-semibold text-[#68737b] sm:mb-12 sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-[#d54c36]">
            {t("breadcrumb.home")}
          </Link>
          <span className="text-[#c4ccd1]">/</span>
          <span style={{ color: "#d54c36" }}>
            {t("breadcrumb.about")}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Photo */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] border border-[#e3e6e8] bg-[#f5f6f7] shadow-[0_14px_38px_rgba(36,52,68,0.08)] lg:aspect-[5/4]">
            <Image
              src="/rihla/about-v3.webp"
              alt={t("company.imageAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute left-5 top-5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#27323b] shadow-[0_5px_18px_rgba(0,0,0,0.08)] sm:text-[13px]">
              {t("company.imageCaption")}
            </span>
          </div>

          {/* Right Copy + 2x2 Feature Grid */}
          <div>
            <div className="label">{t("company.title")}</div>

            <h2
              style={{
                fontSize: "clamp(30px, 3.4vw, 46px)",
                lineHeight: 1.14,
                letterSpacing: "-0.04em",
              }}
              className="font-bold text-[#27323b]"
            >
              {t("intro.title")}
            </h2>

            <p className="mt-5 text-[16px] leading-[1.7] text-[#68737b]">
              {t("company.description.part1")}
            </p>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#68737b]">
              {t("company.description.part2")}
            </p>

            {/* 2x2 Feature Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
              {storyFeatures.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="flex items-start gap-3.5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#fff4f0] text-[#d54c36]">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <div>
                      <b className="block text-[15px] font-bold text-[#27323b]">
                        {feat.title}
                      </b>
                      <small className="mt-0.5 block text-[13px] leading-snug text-[#68737b]">
                        {feat.description}
                      </small>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. Mission & Vision Band ─── */}
      <section className="border-y border-[#eceff1] bg-[#fafbfc] py-14 sm:py-20">
        <div className="wrap grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Mission Card */}
          <div className="rounded-[22px] border border-[#e3e6e8] bg-white p-7 shadow-[0_8px_24px_rgba(38,50,59,0.04)] sm:p-10">
            <div className="label">{t("mission.eyebrow")}</div>
            <h3
              style={{ fontSize: "clamp(24px, 2.5vw, 30px)", lineHeight: 1.2, letterSpacing: "-0.03em" }}
              className="font-bold text-[#27323b]"
            >
              {t("mission.title")}
            </h3>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#68737b]">
              {t("mission.description")}
            </p>
          </div>

          {/* Vision Card */}
          <div className="rounded-[22px] border border-[#e3e6e8] bg-white p-7 shadow-[0_8px_24px_rgba(38,50,59,0.04)] sm:p-10">
            <div className="label">{t("vision.eyebrow")}</div>
            <h3
              style={{ fontSize: "clamp(24px, 2.5vw, 30px)", lineHeight: 1.2, letterSpacing: "-0.03em" }}
              className="font-bold text-[#27323b]"
            >
              {t("vision.title")}
            </h3>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#68737b]">
              {t("vision.description")}
            </p>
          </div>
        </div>
      </section>

      {/* ─── 4. CTA Banner ─── */}
      <section className="cta-section">
        <div className="wrap cta-panel">
          <div>
            <div className="label">{t("hero.subtitle")}</div>
            <h2>{ctaT("title")}</h2>
            <p>{ctaT("description")}</p>
          </div>
          <Link
            href="/trips"
            style={{ color: "#ffffff" }}
            className="button"
          >
            {ctaT("button")}
          </Link>
        </div>
      </section>
    </div>
  );
}
