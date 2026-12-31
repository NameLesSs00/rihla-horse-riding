"use client";

import Image from "next/image";

import { Link } from "@/src/i18n/navigation";
import { useTripTypesQuery } from "@/src/features/tours/api/get-trip-types";
import type { TripType } from "@/src/features/tours/types/trip-type";
import { getImageUrl } from "@/src/shared/config/api";
import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";

interface TripTypePresentation {
  eyebrow: string;
  headline: string;
  description: string;
  tags: string[];
  badge: string;
  fallbackImage: string;
  fallbackAlt: string;
}

function getTripTypePresentation(tripType: TripType): TripTypePresentation {
  const normalized = (tripType.name || "").trim().toLowerCase();

  if (/\b(sea|beach|coast|water|ocean|red sea|mer|мор|mare|morz)\b/.test(normalized)) {
    return {
      eyebrow: "Hurghada · Red Sea",
      headline: tripType.name,
      description:
        "Explore the beautiful coastline and experience the joy of riding through the shimmering shallows with your horse.",
      tags: ["Beach & coastline", "Water experience", "Photo opportunities"],
      badge: "Sea experience",
      fallbackImage: "/rihla/sea.webp",
      fallbackAlt:
        "Two riders walking on horseback in the turquoise waters of Hurghada",
    };
  }

  if (/\b(land|desert|trail|mountain|safari|terrestre|пустын|uscat|ląd)\b/.test(normalized)) {
    return {
      eyebrow: "Hurghada · Egyptian desert",
      headline: tripType.name,
      description:
        "Follow the sandy trails, admire the mountain scenery and enjoy the freedom of riding across the Egyptian desert.",
      tags: ["Desert trails", "Mountain views", "Outdoor adventure"],
      badge: "Land experience",
      fallbackImage: "/rihla/desert-v2.webp",
      fallbackAlt:
        "A rider on a brown Arabian horse exploring the desert outside Hurghada",
    };
  }

  return {
    eyebrow: "Hurghada · Soul Horses",
    headline: tripType.name,
    description:
      "Discover guided horseback trips crafted around this experience category in Hurghada.",
    tags: ["Guided ride", "All skill levels", "Small groups"],
    badge: tripType.name,
    fallbackImage: "/rihla/sea.webp",
    fallbackAlt: tripType.name,
  };
}

export function ExperiencesSection() {
  const {
    data: tripTypes = [],
    isLoading,
    error,
    refetch,
  } = useTripTypesQuery();

  return (
    <RihlaReveal>
      <section id="experiences" className="trips wrap">
        <div className="section-title">
          <div>
            <div className="label">Find your experience</div>
            <h2>
              Choose your adventure, <span>ride your way.</span>
            </h2>
          </div>
          <p>
            Explore our curated horseback experiences across the turquoise Red
            Sea shoreline, golden desert trails, and beyond.
          </p>
        </div>

        <div
          className={`cards ${tripTypes.length === 2 ? "cards--compact-pair" : ""}`}
        >
          {isLoading ? (
            <p className="demo-note">Loading experiences...</p>
          ) : error ? (
            <div className="demo-note">
              <p>Experiences could not be loaded right now.</p>
              <button
                type="button"
                className="link"
                onClick={() => void refetch()}
              >
                Try again
              </button>
            </div>
          ) : tripTypes.length === 0 ? (
            <p className="demo-note">
              No experience types are available right now. Please check back
              soon.
            </p>
          ) : (
            tripTypes.map((tripType) => {
              const meta = getTripTypePresentation(tripType);
              const imageSrc =
                getImageUrl(tripType.imageUrl) || meta.fallbackImage;
              const description =
                tripType.description?.trim() || meta.description;

              return (
                <article
                  className="ride-card relative cursor-pointer"
                  key={tripType.id}
                >
                  <Link
                    href={`/trips?typeId=${tripType.id}`}
                    aria-label={`Explore ${meta.headline}`}
                    className="absolute inset-0 z-10"
                  />
                  <div className="ride-img">
                    <Image
                      src={imageSrc}
                      alt={meta.fallbackAlt}
                      width={900}
                      height={600}
                      unoptimized
                    />
                    <span className="ride-img-label">{meta.badge}</span>
                  </div>
                  <div className="ride-card-content">
                    <div className="label">{meta.eyebrow}</div>
                    <h3>{meta.headline}</h3>
                    <p>{description}</p>
                    <div className="ride-meta">
                      {meta.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="ride-bottom">
                      <span className="text-[12px] font-medium text-[#66737c]">
                        Browse available rides
                      </span>
                      <span className="button relative z-20 pointer-events-none">
                        Explore →
                      </span>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </RihlaReveal>
  );
}
