"use client";

import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Compass, Trash2, ArrowRight } from "lucide-react";

import { Link } from "@/src/i18n/navigation";
import { useSavedTripsStore } from "@/src/store/use-saved-trips-store";
import { TourCard } from "@/src/features/tours/components/tour-card";

const subscribeToSavedTripsHydration = (onStoreChange: () => void) =>
  useSavedTripsStore.persist.onFinishHydration(onStoreChange);

const getSavedTripsHydrationSnapshot = () =>
  useSavedTripsStore.persist.hasHydrated();

const getServerSavedTripsHydrationSnapshot = () => false;

function SavedTripsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col overflow-hidden rounded-[21px] border border-[#e3e6e8] bg-white animate-pulse"
        >
          <div className="aspect-[16/10] w-full bg-[#f0f2f3]" />
          <div className="p-5 space-y-3">
            <div className="h-4 w-1/3 rounded bg-[#f0f2f3]" />
            <div className="h-5 w-4/5 rounded bg-[#f0f2f3]" />
            <div className="h-4 w-2/3 rounded bg-[#f0f2f3]" />
            <div className="mt-4 h-10 w-full rounded-full bg-[#f0f2f3]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SavedTripsPage() {
  const t = useTranslations("SavedTripsPage");
  const { savedTrips, clearSavedTrips } = useSavedTripsStore();

  const ready = useSyncExternalStore(
    subscribeToSavedTripsHydration,
    getSavedTripsHydrationSnapshot,
    getServerSavedTripsHydrationSnapshot,
  );

  return (
    <div className="min-h-[75vh] bg-white">
      {/* Page Header */}
      <section className="border-b border-[#eceff1] bg-[#fafbfc] py-10 sm:py-14">
        <div className="wrap">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs font-semibold text-[#68737b] sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-[#d54c36]">
              {t("breadcrumb.home")}
            </Link>
            <span className="text-[#c4ccd1]">/</span>
            <span style={{ color: "#d54c36" }}>
              {t("breadcrumb.savedTrips")}
            </span>
          </nav>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-[640px]">
              <div className="label">{t("hero.eyebrow")}</div>
              <h1
                style={{
                  fontSize: "clamp(30px, 3.6vw, 44px)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.04em",
                }}
                className="font-bold text-[#27323b]"
              >
                Saved{" "}
                <span style={{ color: "#d54c36" }}>Experiences</span>
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-[#68737b] sm:text-base">
                {t("hero.subtitle")}
              </p>
            </div>

            {ready && savedTrips.length > 0 ? (
              <div className="flex shrink-0 items-center gap-2.5">
                <Link
                  href="/trips"
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-[#e3e6e8] bg-white px-4 py-2 text-xs font-bold text-[#27323b] transition-colors hover:border-[#d54c36] hover:text-[#d54c36] sm:text-sm"
                >
                  {t("actions.exploreMore")}
                </Link>
                <button
                  type="button"
                  onClick={clearSavedTrips}
                  style={{ color: "#b73d2b" }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#f5c7bf] bg-[#fff4f0] px-4 py-2 text-xs font-bold transition-colors hover:bg-[#ffe8e0] sm:text-sm"
                >
                  <Trash2 size={14} />
                  <span>{t("actions.clearAll")}</span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="wrap py-10 sm:py-14">
        {!ready ? (
          <SavedTripsSkeleton />
        ) : savedTrips.length === 0 ? (
          <div className="mx-auto flex max-w-md flex-col items-center py-14 text-center sm:py-20">
            <div className="mb-5 grid size-14 place-items-center rounded-2xl bg-[#fff4f0] text-[#d54c36]">
              <Heart size={26} strokeWidth={2} />
            </div>
            <h2
              style={{ fontSize: "26px", lineHeight: 1.2, letterSpacing: "-0.03em" }}
              className="font-bold text-[#27323b]"
            >
              {t("empty.title")}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#68737b]">
              {t("empty.description")}
            </p>
            <Link
              href="/trips"
              style={{ color: "#ffffff" }}
              className="button mt-7 inline-flex items-center gap-2"
            >
              <Compass size={17} />
              <span>{t("empty.button")}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div>
            <p className="mb-6 text-sm font-semibold text-[#68737b]">
              {t("actions.savedCount", { count: savedTrips.length })}
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence>
                {savedTrips.map((trip) => (
                  <motion.div
                    key={trip.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  >
                    <TourCard trip={trip} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

