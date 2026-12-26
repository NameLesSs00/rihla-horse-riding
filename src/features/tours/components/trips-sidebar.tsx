"use client";

import { useSyncExternalStore } from "react";
import { ChevronDown, MapPin, SlidersHorizontal, Tags } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { useDestinationsQuery } from "@/src/features/categories/api/get-destinations";
import { useTripTypesQuery } from "@/src/features/tours/api/get-trip-types";

interface TripsSidebarProps {
  filters: {
    destinationId?: number;
    minPrice?: number;
    maxPrice?: number;
    typeId?: number;
  };
  setFilters: React.Dispatch<
    React.SetStateAction<{
      destinationId?: number;
      minPrice?: number;
      maxPrice?: number;
      typeId?: number;
      searchItem?: string;
    }>
  >;
  onClearFilters: () => void;
}

const subscribeToHydration = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );
}

export function TripsSidebar({
  filters,
  setFilters,
  onClearFilters,
}: TripsSidebarProps) {
  const mounted = useHydrated();

  // Fetch all destinations (not just featured)
  const { data: destinations } = useDestinationsQuery(false);
  const { data: tripTypes } = useTripTypesQuery();
  const t = useTranslations("TripsPage.sidebar");

  const hasActiveFilters = Boolean(
    filters.destinationId ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.typeId
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="flex w-full flex-col gap-0 rounded-3xl border border-[#e3e6e8] bg-white p-5 shadow-[0_8px_24px_rgba(38,50,59,0.05)] lg:w-[290px] lg:shrink-0 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto"
    >
      <div className="flex items-center justify-between border-b border-[#eceff1] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-xl bg-[#fff4f0] text-[#d54c36]">
            <SlidersHorizontal size={15} />
          </span>
          <h2
            style={{ fontSize: "17px", lineHeight: 1.2, letterSpacing: "-0.02em" }}
            className="font-bold text-[#27323b]"
          >
            {t("filterTitle")}
          </h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-xs font-bold text-[#d54c36] transition-colors hover:text-[#b73d2b] cursor-pointer"
          >
            {t("clearAll")}
          </button>
        )}
      </div>

      {/* Destination Select */}
      <div className="flex flex-col gap-2 border-b border-[#eceff1] py-5">
        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <MapPin size={14} className="text-[#d54c36]" />
          <span>{t("destination")}</span>
        </label>
        <div className="relative">
          <select
            suppressHydrationWarning
            value={filters.destinationId || ""}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                destinationId: e.target.value
                  ? Number(e.target.value)
                  : undefined,
              }))
            }
            className="w-full appearance-none rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] py-3 pl-4 pr-10 text-sm font-medium text-[#27323b] outline-none transition-all focus:border-[#d54c36] focus:bg-white focus:ring-4 focus:ring-[#d54c36]/10 cursor-pointer"
          >
            <option value="">{t("anyDestination")}</option>
            {mounted &&
              destinations?.map((dest) => (
                <option key={dest.id} value={dest.id}>
                  {dest.name.trim()}
                </option>
              ))}
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>
      </div>

      {/* Price Range */}
      <div className="flex flex-col gap-2 border-b border-[#eceff1] py-5">
        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Tags size={14} className="text-[#d54c36]" />
          <span>{t("priceRange")}</span>
        </label>
        <div className="flex items-center gap-2.5">
          <div className="relative w-full">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400">
              €
            </span>
            <input
              type="number"
              placeholder={t("min")}
              value={filters.minPrice || ""}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  minPrice: e.target.value ? Number(e.target.value) : undefined,
                }))
              }
              className="w-full rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] py-2.5 pl-8 pr-3 text-sm font-medium text-[#27323b] outline-none transition-all focus:border-[#d54c36] focus:bg-white focus:ring-4 focus:ring-[#d54c36]/10"
            />
          </div>
          <span className="text-xs font-semibold text-slate-400">{t("to")}</span>
          <div className="relative w-full">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400">
              €
            </span>
            <input
              type="number"
              placeholder={t("max")}
              value={filters.maxPrice || ""}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  maxPrice: e.target.value ? Number(e.target.value) : undefined,
                }))
              }
              className="w-full rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] py-2.5 pl-8 pr-3 text-sm font-medium text-[#27323b] outline-none transition-all focus:border-[#d54c36] focus:bg-white focus:ring-4 focus:ring-[#d54c36]/10"
            />
          </div>
        </div>
      </div>

      {/* Trips Types */}
      <div className="flex flex-col gap-2.5 pt-4">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {t("tripsTypes")}
        </span>
        <div className="flex max-h-[260px] flex-col gap-1 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => setFilters((prev) => ({ ...prev, typeId: undefined }))}
            style={!filters.typeId ? { color: "#d54c36" } : undefined}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-[13px] font-semibold leading-snug transition-all cursor-pointer ${
              !filters.typeId
                ? "bg-[#fff4f0] text-[#d54c36] border border-[#e3e6e8]"
                : "text-[#68737b] hover:bg-[#fff4f0] hover:text-[#27323b]"
            }`}
          >
            <span>{t("allTrips")}</span>
            {!filters.typeId && (
              <span className="size-2 rounded-full bg-[#d54c36]" />
            )}
          </button>

          {mounted &&
            tripTypes?.map((type) => {
              const isSelected = filters.typeId === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, typeId: type.id }))}
                  style={isSelected ? { color: "#d54c36" } : undefined}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-[13px] font-semibold leading-snug transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#fff4f0] text-[#d54c36] border border-[#e3e6e8]"
                      : "text-[#68737b] hover:bg-[#fff4f0] hover:text-[#27323b]"
                  }`}
                >
                  <span className="truncate pr-2">{type.name.trim()}</span>
                  {isSelected && (
                    <span className="size-2 shrink-0 rounded-full bg-[#d54c36]" />
                  )}
                </button>
              );
            })}
        </div>
      </div>
    </motion.div>
  );
}
