"use client";

import type { Trip } from "@/src/features/tours/types/trip";
import { TourCard } from "@/src/features/tours/components/tour-card";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { Compass, RotateCcw } from "lucide-react";

import {
  MOTION_DURATION,
  MOTION_EASE,
} from "@/src/shared/motion/motion-config";

interface TripsGridProps {
  trips: Trip[];
  isLoading: boolean;
  error: Error | null;
  onResetFilters?: () => void;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.base,
      delay: Math.min(index, 4) * 0.05,
      ease: MOTION_EASE,
    },
  }),
};

export function TripsGrid({ trips, isLoading, error, onResetFilters }: TripsGridProps) {
  const t = useTranslations("TripsPage.grid");
  
  if (error) {
    return (
      <div className="flex w-full items-center justify-center rounded-3xl border border-red-100 bg-white p-12 text-center shadow-xs">
        <p className="text-base font-bold text-red-600">{t("error")}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-[460px] w-full animate-pulse rounded-[24px] bg-slate-200/70 border border-slate-200/80 md:h-[480px]"
          />
        ))}
      </div>
    );
  }

  if (trips.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center rounded-3xl border border-gray-200/80 bg-white p-12 sm:p-16 text-center shadow-xs">
        <div className="flex size-14 items-center justify-center rounded-full bg-[#fff4f0] text-[#d54c36] mb-4">
          <Compass size={28} strokeWidth={1.8} />
        </div>
        <p className="text-lg font-extrabold text-[#27323b]">{t("noTripsTitle")}</p>
        <p className="mt-1.5 text-sm text-[#68737b] max-w-sm">
          {t("noTripsDescription")}
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            style={{ color: "#ffffff" }}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d54c36] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#b73d2b] hover:shadow-md active:scale-95 cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>{t("resetFilters")}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {trips.map((trip, index) => (
          <motion.div
            key={trip.id}
            custom={index}
            layout
            variants={cardVariants}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -8 }}
            transition={{
              layout: {
                type: "spring",
                stiffness: 160,
                damping: 24,
              },
            }}
          >
            <TourCard trip={trip} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
