"use client";

import Image from "next/image";

import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";

interface StorySectionProps {
  onOpenBooking: () => void;
}

export function StorySection({ onOpenBooking }: StorySectionProps) {
  return (
    <RihlaReveal>
      <section className="about" id="our-story">
        <div className="wrap about-layout">
          <div className="about-pictures">
            <div className="about-main">
              <Image
                src="/rihla/about-v3.webp"
                loading="lazy"
                alt="A rider preparing for the journey with an Arabian horse"
                width={900}
                height={700}
                unoptimized
              />
            </div>
            <span className="about-caption">The connection comes first</span>
            <div className="about-inset">
              <Image
                src="/rihla/hero-v2.webp"
                alt="Horseback adventure in the sea"
                loading="lazy"
                width={500}
                height={500}
                unoptimized
              />
            </div>
          </div>

          <div className="about-text">
            <div className="script-label">More than just a ride</div>
            <h2>
              Make memories that last <span className="accent">a lifetime.</span>
            </h2>
            <p>
              Take a break from the usual holiday routine. Enjoy Hurghada&apos;s
              spectacular scenery and the special connection between horse and
              rider.
            </p>
            <div className="benefit-list">
              <div className="benefit">
                <span className="tick" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <b>Ride at your own level</b>
                  <p>
                    Tell us about your experience so the right route and support
                    can be discussed.
                  </p>
                </div>
              </div>
              <div className="benefit">
                <span className="tick" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <b>Respect and care for horses</b>
                  <p>
                    The wellbeing of the horse should come first on every
                    adventure.
                  </p>
                </div>
              </div>
              <div className="benefit">
                <span className="tick" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <b>Explore Hurghada responsibly</b>
                  <p>
                    Enjoy the coast and desert with care for the natural
                    surroundings.
                  </p>
                </div>
              </div>
            </div>
            <button type="button" className="button" onClick={onOpenBooking}>
              Plan your ride
            </button>
          </div>
        </div>
      </section>
    </RihlaReveal>
  );
}
