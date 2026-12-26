"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import { heroSlides } from "@/src/features/rihla/data/homepage-data";
import { MOTION_DURATION, MOTION_EASE } from "@/src/shared/motion/motion-config";

interface HeroSectionProps {
  slideIndex: number;
  onSelectSlide: (index: number, ride: string) => void;
  onOpenBooking: () => void;
}

export function HeroSection({
  slideIndex,
  onSelectSlide,
  onOpenBooking,
}: HeroSectionProps) {
  const slide = heroSlides[slideIndex];

  return (
    <section className="hero" aria-label="Featured horseback experiences">
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={slide.image}
          className="hero-bg"
          style={{
            backgroundImage: `url('/rihla/${slide.image}')`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: MOTION_DURATION.hero, ease: MOTION_EASE }}
        />
      </AnimatePresence>

      <div className="hero-content wrap">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.image}
            className="hero-text"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
          >
            <div className="script-label">{slide.kicker}</div>
            <h1>
              {slide.titlePrefix}{" "}
              <span className="accent">{slide.titleAccent}</span>
            </h1>
            <p>{slide.description}</p>
            <div className="hero-actions">
              <a href="#experiences" className="button">
                Explore our rides
              </a>
              <button
                type="button"
                className="button white"
                onClick={onOpenBooking}
              >
                Plan your adventure
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="hero-switcher" aria-label="Choose featured experience">
        {heroSlides.map((item, index) => (
          <button
            type="button"
            className={`hero-slide ${slideIndex === index ? "active" : ""}`}
            aria-pressed={slideIndex === index}
            key={item.image}
            onClick={() => onSelectSlide(index, item.ride)}
          >
            <Image
              src={`/rihla/${item.image}`}
              alt=""
              width={160}
              height={101}
              unoptimized
            />
            <span>{index === 0 ? "Sea riding" : "Desert riding"}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
