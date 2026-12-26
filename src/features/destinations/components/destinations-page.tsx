"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { useDestinationsQuery } from "@/src/features/categories/api/get-destinations";
import { DestinationCard } from "@/src/features/destinations/components/destination-card";
import { DestinationsHero } from "@/src/features/destinations/components/destinations-hero";
import { Link } from "@/src/i18n/navigation";
import {
  staggerGridVariants as gridVariants,
  staggerItemVariants as cardVariants,
} from "@/src/shared/motion/motion-config";

function DestinationCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[22px] border border-[#e3e6e8] bg-white animate-pulse">
      <div className="aspect-[16/10] w-full bg-[#eef0f2]" />
      <div className="flex items-center justify-between gap-4 p-5">
        <div className="flex-1 space-y-2">
          <div className="h-5 w-2/3 rounded bg-[#eef0f2]" />
          <div className="h-3.5 w-1/3 rounded bg-[#eef0f2]" />
        </div>
        <div className="size-10 rounded-full bg-[#eef0f2]" />
      </div>
    </div>
  );
}

export function DestinationsPage() {
  const { data: destinations, isLoading, isError } = useDestinationsQuery(false);
  const t = useTranslations("DestinationsPage");

  const sortedDestinations = [...(destinations ?? [])].sort((a, b) => {
    if (a.id === 2 || /hurghada/i.test(a.name)) return -1;
    if (b.id === 2 || /hurghada/i.test(b.name)) return 1;
    if (a.isFeatured === b.isFeatured) return a.name.localeCompare(b.name);
    return a.isFeatured ? -1 : 1;
  });

  return (
    <div className="min-h-screen bg-[#fafbfc]">
      <DestinationsHero />

      <section className="wrap py-10 sm:py-14 lg:py-16">
        {/* Breadcrumbs */}
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          aria-label={t("breadcrumb.ariaLabel")}
          className="mb-8 flex items-center gap-2 text-xs font-semibold text-[#68737b] sm:mb-10 sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-[#d54c36]">
            {t("breadcrumb.home")}
          </Link>
          <span className="text-[#c4ccd1]">/</span>
          <span style={{ color: "#d54c36" }}>
            {t("breadcrumb.destinations")}
          </span>
        </motion.nav>

        {isLoading && !destinations ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <DestinationCardSkeleton key={i} />
            ))}
          </div>
        ) : isError && !destinations ? (
          <div className="rounded-[22px] border border-[#e3e6e8] bg-white px-6 py-14 text-center">
            <p className="text-[15px] font-medium text-[#68737b]">{t("error")}</p>
          </div>
        ) : sortedDestinations.length > 0 ? (
          <motion.div
            variants={gridVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {sortedDestinations.map((destination) => (
              <motion.div
                key={destination.id}
                variants={cardVariants}
              >
                <DestinationCard destination={destination} variant="page" />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="rounded-[22px] border border-[#e3e6e8] bg-white px-6 py-14 text-center">
            <p className="text-[15px] font-medium text-[#68737b]">{t("empty")}</p>
          </div>
        )}
      </section>
    </div>
  );
}
