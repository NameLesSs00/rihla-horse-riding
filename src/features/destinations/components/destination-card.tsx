"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

import { AppImage } from "@/src/shared/components/app-image";
import { Link } from "@/src/i18n/navigation";
import type { ApiDestination } from "@/src/features/destinations/api/get-popular-destinations";

interface DestinationCardProps {
  destination: ApiDestination;
  variant?: "home" | "page";
}

export function DestinationCard({
  destination,
  variant = "page",
}: DestinationCardProps) {
  const t = useTranslations("DestinationsPage.card");
  const isPage = variant === "page";

  return (
    <Link
      href={`/trips?destinationId=${destination.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#e3e6e8] bg-white shadow-[0_8px_24px_rgba(38,50,59,0.05)] transition-all duration-250 hover:-translate-y-1 hover:border-[#f0c7be] hover:shadow-[0_14px_34px_rgba(38,50,59,0.09)]"
    >
      {/* Image */}
      <div
        className={`relative w-full overflow-hidden bg-[#f0f2f3] ${
          isPage ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <AppImage
          src={destination.imageUrl}
          alt={destination.name}
          fill
          sizes={
            isPage
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              : "(max-width: 640px) 50vw, 25vw"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />

        {destination.isFeatured ? (
          <span
            style={{ color: "#d54c36" }}
            className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] shadow-[0_4px_12px_rgba(38,50,59,0.12)] backdrop-blur-[2px]"
          >
            Popular
          </span>
        ) : null}
      </div>

      {/* Content */}
      <div className="flex flex-1 items-center justify-between gap-3 p-5">
        <div className="min-w-0">
          <h3
            style={{ fontSize: isPage ? "21px" : "18px", lineHeight: 1.25, letterSpacing: "-0.025em" }}
            className="truncate font-bold text-[#27323b] transition-colors group-hover:text-[#d54c36]"
          >
            {destination.name.trim()}
          </h3>
          <div className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-[#68737b]">
            <MapPin size={14} className="shrink-0 text-[#d54c36]" />
            <span className="truncate">{t("exploreTours")}</span>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-[#fff4f0] text-[#d54c36] transition-all duration-200 group-hover:bg-[#d54c36] group-hover:text-white"
        >
          <ArrowUpRight size={18} strokeWidth={2.2} />
        </span>
      </div>
    </Link>
  );
}
