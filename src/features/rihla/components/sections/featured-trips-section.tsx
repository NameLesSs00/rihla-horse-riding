"use client";

import { useState } from "react";
import Image from "next/image";

import { Link } from "@/src/i18n/navigation";
import { useTripsQuery } from "@/src/features/tours/api/get-trips";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { formatTripDuration } from "@/src/features/tours/utils/format-trip-duration";
import { generateTripSlug } from "@/src/features/tours/utils/slugify";
import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";
import {
  getTripCategory,
  stripHtml,
} from "@/src/features/rihla/utils/homepage-utils";

export function FeaturedTripsSection() {
  const [filter, setFilter] = useState<"all" | "sea" | "desert">("all");
  const {
    data: backendTrips = [],
    isLoading: isTripsLoading,
    error: tripsError,
    refetch: refetchTrips,
  } = useTripsQuery({ pageSize: 100, pageNumber: 1 });

  const visibleTrips = backendTrips
    .filter((trip) => filter === "all" || getTripCategory(trip) === filter)
    .slice(0, 3);

  return (
    <RihlaReveal>
      <section className="featured" id="featured">
        <div className="wrap">
          <div className="section-title">
            <div>
              <div className="label">Discover our programs</div>
              <h2>
                Featured <span>Trips</span>
              </h2>
            </div>
            <p>
              Discover horseback adventures on the Red Sea coast and across
              Hurghada&apos;s breathtaking desert.
            </p>
          </div>

          <div className="featured-controls">
            <div
              className="featured-filter"
              role="group"
              aria-label="Filter featured trips"
            >
              {(["all", "sea", "desert"] as const).map((value) => (
                <button
                  type="button"
                  className={filter === value ? "active" : ""}
                  aria-pressed={filter === value}
                  key={value}
                  onClick={() => setFilter(value)}
                >
                  {value === "all"
                    ? "All trips"
                    : value === "sea"
                      ? "Sea riding"
                      : "Desert riding"}
                </button>
              ))}
            </div>
          </div>

          <div className="featured-grid">
            {isTripsLoading ? (
              <p className="demo-note">Loading trips...</p>
            ) : tripsError ? (
              <div className="demo-note">
                <p>Trips could not be loaded.</p>
                <button
                  type="button"
                  className="link"
                  onClick={() => void refetchTrips()}
                >
                  Try again
                </button>
              </div>
            ) : visibleTrips.length === 0 ? (
              <p className="demo-note">No trips match this filter.</p>
            ) : (
              visibleTrips.map((trip) => {
                const category = getTripCategory(trip);
                const description = stripHtml(trip.description);
                const imageUrl =
                  trip.images.find((image) => image.isPrimary)?.imageUrl ||
                  trip.images[0]?.imageUrl ||
                  "/rihla/hero-v2.webp";

                return (
                  <article
                    className="program-card"
                    data-category={category ?? "all"}
                    key={trip.id}
                  >
                    <div className="program-photo">
                      <Image
                        src={imageUrl}
                        alt={trip.name}
                        loading="lazy"
                        width={900}
                        height={600}
                        unoptimized
                      />
                      <span className="program-tag">
                        {category === "sea"
                          ? "Sea riding"
                          : category === "desert"
                            ? "Desert riding"
                            : trip.tripTypeName || "Experience"}
                      </span>
                    </div>
                    <div className="program-content">
                      <div className="label">
                        {trip.destinationInfo?.name ||
                          trip.destination ||
                          "Hurghada"}
                      </div>
                      <h3>{trip.name}</h3>
                      <p>
                        {description ||
                          "Explore this trip and confirm the details with our team."}
                      </p>
                      <div className="program-facts">
                        <span>
                          {formatTripDuration(
                            trip.durationValue,
                            trip.durationTypeName,
                            "en",
                          )}
                        </span>
                        <span>{trip.tripTypeName || "Experience"}</span>
                      </div>
                      <div className="program-bottom">
                        <div className="program-price">
                          {formatPrice(
                            trip.adultPrice,
                            trip.currencyName || "EUR",
                          )}
                          <small>Per rider</small>
                        </div>
                        <Link
                          href={`/trips/${generateTripSlug(trip.id, trip.name)}`}
                          className="button"
                        >
                          View trip
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>
    </RihlaReveal>
  );
}
