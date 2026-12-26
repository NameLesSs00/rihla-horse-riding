"use client";

import Image from "next/image";

import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";

interface ExperiencesSectionProps {
  onOpenRideDetails: (index: number) => void;
  onOpenBooking: (ride: string) => void;
}

export function ExperiencesSection({
  onOpenRideDetails,
  onOpenBooking,
}: ExperiencesSectionProps) {
  return (
    <RihlaReveal>
      <section id="experiences" className="trips wrap">
        <div className="section-title">
          <div>
            <div className="label">Find your experience</div>
            <h2>
              Two adventures, <span>one amazing journey.</span>
            </h2>
          </div>
          <p>
            Whether you dream of riding through turquoise water or exploring
            wide-open desert landscapes, there&apos;s a ride for you.
          </p>
        </div>

        <div className="cards">
          <article className="ride-card">
            <div className="ride-img">
              <Image
                src="/rihla/sea.webp"
                alt="Two riders walking on horseback in the turquoise waters of Hurghada"
                width={900}
                height={600}
                unoptimized
              />
              <span className="ride-img-label">Sea experience</span>
            </div>
            <div className="ride-card-content">
              <div className="label">Hurghada · Red Sea</div>
              <h3>Horse Riding in the Sea</h3>
              <p>
                Explore the beautiful coastline and experience the joy of riding
                through the shimmering shallows with your horse.
              </p>
              <div className="ride-meta">
                <span>Beach &amp; coastline</span>
                <span>Water experience</span>
                <span>Photo opportunities</span>
              </div>
              <div className="ride-bottom">
                <button
                  type="button"
                  className="link"
                  onClick={() => onOpenRideDetails(0)}
                >
                  View experience
                </button>
                <button
                  type="button"
                  className="button"
                  onClick={() => onOpenBooking("Sea horseback ride")}
                >
                  Book this ride
                </button>
              </div>
            </div>
          </article>

          <article className="ride-card">
            <div className="ride-img">
              <Image
                src="/rihla/desert-v2.webp"
                alt="A rider on a brown Arabian horse exploring the desert outside Hurghada"
                width={900}
                height={600}
                unoptimized
              />
              <span className="ride-img-label">Land experience</span>
            </div>
            <div className="ride-card-content">
              <div className="label">Hurghada · Egyptian desert</div>
              <h3>Horse Riding in the Desert</h3>
              <p>
                Follow the sandy trails, admire the mountain scenery and enjoy
                the freedom of riding across the Egyptian desert.
              </p>
              <div className="ride-meta">
                <span>Desert trails</span>
                <span>Mountain views</span>
                <span>Outdoor adventure</span>
              </div>
              <div className="ride-bottom">
                <button
                  type="button"
                  className="link"
                  onClick={() => onOpenRideDetails(1)}
                >
                  View experience
                </button>
                <button
                  type="button"
                  className="button"
                  onClick={() => onOpenBooking("Desert horseback ride")}
                >
                  Book this ride
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </RihlaReveal>
  );
}
