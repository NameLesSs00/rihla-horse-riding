"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import {
  heroContainerVariants as containerVariants,
  heroItemVariants as itemVariants,
} from "@/src/shared/motion/motion-config";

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
          src="/rihla/destinations-hero.jpg"
          alt={t("imageAlt")}
          fill
          priority
          className="object-cover object-[center_45%]"
          sizes="100vw"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.94)_35%,rgba(255,255,255,0.72)_58%,rgba(255,255,255,0.18)_78%,transparent_95%)]"
      />

      <div className="absolute inset-0 mx-auto flex w-full max-w-[1392px] flex-col justify-center px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-[760px] text-left"
        >
          <motion.div variants={itemVariants} className="label">
            Explore Hurghada &amp; Beyond
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="font-heading text-2xl sm:text-4xl lg:text-[50px] font-extrabold leading-[1.15] tracking-tight text-[#1b242c]"
          >
            {t("title")}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-3.5 max-w-[600px] text-sm font-medium leading-relaxed text-[#3d4a54] sm:text-base lg:text-lg"
          >
            {t("subtitle")}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
