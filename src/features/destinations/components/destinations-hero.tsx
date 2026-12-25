"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export function DestinationsHero() {
  const t = useTranslations("DestinationsPage.hero");

  return (
    <section className="relative h-[380px] w-full overflow-hidden sm:h-[460px] lg:h-[520px]">
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/rihla/hero-v3-desert.webp"
          alt={t("imageAlt")}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-white/15 sm:from-white/90 sm:via-white/65 sm:to-transparent" />

      <div className="absolute inset-0 mx-auto flex w-full max-w-[1392px] flex-col justify-center px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-[760px] text-left"
        >
          <motion.h1
            variants={itemVariants}
            className="font-heading text-2xl sm:text-4xl lg:text-[50px] font-extrabold leading-[1.15] tracking-tight text-[#27323b]"
          >
            {t("title")}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-3.5 max-w-[620px] text-sm font-normal leading-relaxed text-[#68737b] sm:text-base lg:text-lg"
          >
            {t("subtitle")}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
