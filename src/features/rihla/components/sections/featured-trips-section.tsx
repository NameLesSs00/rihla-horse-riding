"use client";

import { useState } from "react";
import Image from "next/image";

import { Link } from "@/src/i18n/navigation";
import { useTripsQuery } from "@/src/features/tours/api/get-trips";
import { useTripTypesQuery } from "@/src/features/tours/api/get-trip-types";
import { getTripStartingPrice } from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { formatTripDuration } from "@/src/features/tours/utils/format-trip-duration";
import { generateTripSlug } from "@/src/features/tours/utils/slugify";
import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";
import { stripHtml } from "@/src/features/rihla/utils/homepage-utils";

export function FeaturedTripsSection() {
  const [selectedTypeId, setSelectedTypeId] = useState<number | "all">("all");
  const { data: tripTypes = [] } = useTripTypesQuery();
  const {
    data: backendTrips = [],
    isLoading: isTripsLoading,
    error: tripsError,
    refetch: refetchTrips,
  } = useTripsQuery({ pageSize: 100, pageNumber: 1 });

  const visibleTrips = backendTrips
    .filter((trip) => {
      if (selectedTypeId === "all") return true;
      return trip.subTripType?.tripTypeId === selectedTypeId;
    })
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
              <button
                type="button"
                className={selectedTypeId === "all" ? "active" : ""}
                aria-pressed={selectedTypeId === "all"}
                onClick={() => setSelectedTypeId("all")}
              >
                All trips
              </button>
              {tripTypes.map((tripType) => (
                <button
                  type="button"
                  className={selectedTypeId === tripType.id ? "active" : ""}
                  aria-pressed={selectedTypeId === tripType.id}
                  key={tripType.id}
                  onClick={() => setSelectedTypeId(tripType.id)}
                >
                  {tripType.name}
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
                const description = stripHtml(trip.description);
                const imageUrl =
                  trip.images.find((image) => image.isPrimary)?.imageUrl ||
                  trip.images[0]?.imageUrl ||
                  "/rihla/hero-v2.webp";
                const categoryLabel =
                  trip.subTripType?.name ||
                  trip.subTripType?.tripTypeName ||
                  "Experience";
                const startingPrice = getTripStartingPrice(trip);

                const tripUrl = `/trips/${generateTripSlug(trip.id, trip.name)}`;

                return (
                  <article
                    className="program-card relative cursor-pointer"
                    key={trip.id}
                  >
                    <Link
                      href={tripUrl}
                      aria-label={trip.name}
                      className="absolute inset-0 z-10"
                    />
                    <div className="program-photo">
                      <Image
                        src={imageUrl}
                        alt={trip.name}
                        loading="lazy"
                        width={900}
                        height={600}
                        unoptimized
                      />
                      <span className="program-tag">{categoryLabel}</span>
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
                        <span>{categoryLabel}</span>
                      </div>
                      <div className="program-bottom">
                        <div className="program-price">
                          {startingPrice > 0 ? (
                            <>
                              {formatPrice(
                                startingPrice,
                                trip.currencyName || "EUR",
                              )}
                              <small>Per rider</small>
                            </>
                          ) : (
                            <span>Contact us for price</span>
                          )}
                        </div>
                        <span className="button relative z-20 pointer-events-none">
                          View trip
                        </span>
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
