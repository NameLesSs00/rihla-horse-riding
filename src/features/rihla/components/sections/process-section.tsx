"use client";

import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";

export function ProcessSection() {
  return (
    <RihlaReveal>
      <section className="process">
        <div className="wrap">
          <div className="center-top">
            <div className="label">Your next adventure</div>
            <h2>
              Book your ride <span className="accent">in a few simple steps.</span>
            </h2>
            <p>Getting ready for a horseback adventure in Hurghada is easy.</p>
          </div>
          <div className="steps">
            <article className="step">
              <span className="step-icon" aria-hidden="true">
                ♞
              </span>
              <h3>Choose your experience</h3>
              <p>Pick a sea ride or desert ride that matches your holiday plans.</p>
            </article>
            <article className="step">
              <span className="step-icon" aria-hidden="true">
                ▦
              </span>
              <h3>Plan your date</h3>
              <p>
                Share your preferred date, number of riders and riding experience.
              </p>
            </article>
            <article className="step">
              <span className="step-icon" aria-hidden="true">
                ✓
              </span>
              <h3>Confirm and enjoy</h3>
              <p>
                Confirm your arrangements with the operator and get ready to ride.
              </p>
            </article>
          </div>
        </div>
      </section>
    </RihlaReveal>
  );
}
