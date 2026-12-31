"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { Link } from "@/src/i18n/navigation";
import type { HeroMediaData } from "@/src/features/admin/hero-images/types";
import {
  resolvePublicHeroVideoUrl,
  usePublicHeroMediaQuery,
} from "@/src/features/rihla/api/get-hero-images";
import { heroSlides as fallbackSlides } from "@/src/features/rihla/data/homepage-data";
import { getImageUrl } from "@/src/shared/config/api";
import { MOTION_DURATION, MOTION_EASE } from "@/src/shared/motion/motion-config";

const AUTO_SWITCH_MS = 6000;

interface HeroSectionProps {
  slideIndex: number;
  onSelectSlide: (index: number) => void;
  initialHeroMedia?: HeroMediaData | null;
}

interface NormalizedHeroSlide {
  id: string;
  imageUrl: string;
  kicker: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  label: string;
  ride: string;
}

function splitHeadline(text: string): { prefix: string; accent: string } {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      prefix: "An unforgettable adventure",
      accent: "on horseback.",
    };
  }
  const words = trimmed.split(/\s+/);
  if (words.length <= 2) {
    return { prefix: trimmed, accent: "" };
  }
  const accent = words.slice(-2).join(" ");
  const prefix = words.slice(0, -2).join(" ");
  return { prefix, accent };
}

export function HeroSection({
  slideIndex,
  onSelectSlide,
  initialHeroMedia,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const { data: heroMedia, isLoading } = usePublicHeroMediaQuery(initialHeroMedia);
  const backendImages = useMemo(
    () => heroMedia?.images ?? [],
    [heroMedia?.images],
  );
  const videoSrc = resolvePublicHeroVideoUrl(heroMedia?.video);
  const showHeroVideo = Boolean(
    heroMedia && !heroMedia.isDisplayImage && videoSrc,
  );
  const showFallbackBackground = !isLoading && !heroMedia?.images?.length && !showHeroVideo;

  const slides: NormalizedHeroSlide[] = useMemo(
    () =>
      backendImages.length > 0
        ? backendImages.map((item, index) => {
            const { prefix, accent } = splitHeadline(item.title || "");
            return {
              id: item.id || `backend-hero-${index}`,
              imageUrl: getImageUrl(item.imageUrl),
              kicker: "Discover Hurghada differently",
              titlePrefix: prefix,
              titleAccent: accent,
              description:
                item.description?.trim() ||
                "From the crystal-clear waters of the Red Sea to the golden desert trails, discover a beautiful new side of Hurghada.",
              label: item.title?.trim() || `Slide ${index + 1}`,
              ride: item.title?.trim() || "Sea horseback ride",
            };
          })
        : [
            {
              id: fallbackSlides[0].image,
              imageUrl: `/rihla/${fallbackSlides[0].image}`,
              kicker: fallbackSlides[0].kicker,
              titlePrefix: fallbackSlides[0].titlePrefix,
              titleAccent: fallbackSlides[0].titleAccent,
              description: fallbackSlides[0].description,
              label: "Sea riding",
              ride: fallbackSlides[0].ride,
            },
          ],
    [backendImages],
  );

  const safeIndex = slideIndex >= slides.length ? 0 : slideIndex;
  const slide = slides[safeIndex];

  // Auto-advance only when displaying multiple image slides (paused in video mode).
  useEffect(() => {
    if (showHeroVideo || slides.length <= 1) {
      return;
    }

    const timer = window.setTimeout(() => {
      const nextIndex = (safeIndex + 1) % slides.length;
      onSelectSlide(nextIndex);
    }, AUTO_SWITCH_MS);

    return () => window.clearTimeout(timer);
  }, [showHeroVideo, safeIndex, slides, onSelectSlide]);

  return (
    <section className="hero" aria-label="Featured horseback experiences">
      {showHeroVideo ? (
        <div className="hero-bg">
          <video
            className="hero-video"
            src={videoSrc}
            poster={backendImages[0]?.imageUrl ? getImageUrl(backendImages[0].imageUrl) : undefined}
            autoPlay={!shouldReduceMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        </div>
      ) : backendImages.length > 0 || showFallbackBackground ? (
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={slide.id}
            className="hero-bg"
            style={{
              backgroundImage: `url('${slide.imageUrl}')`,
            }}
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATION.hero, ease: MOTION_EASE }}
          />
        </AnimatePresence>
      ) : (
        <div className="hero-bg" aria-hidden="true" />
      )}

      <div className="hero-content wrap">
        <div className="hero-text">
          <div className="script-label">{slide.kicker}</div>
          <h1>
            {slide.titlePrefix}
            {slide.titleAccent ? (
              <>
                {" "}
                <span className="accent">{slide.titleAccent}</span>
              </>
            ) : null}
          </h1>
          <p>{slide.description}</p>
          <div className="hero-actions">
            <Link href="/trips" className="button">
              Explore our rides
            </Link>
            <Link href="/contact-us" className="button white">
              Contact us
            </Link>
          </div>
        </div>
      </div>

      {!showHeroVideo && slides.length > 1 ? (
        <div className="hero-switcher" aria-label="Choose featured experience">
          {slides.map((item, index) => (
            <button
              type="button"
              className={`hero-slide ${safeIndex === index ? "active" : ""}`}
              aria-pressed={safeIndex === index}
              key={item.id}
              onClick={() => onSelectSlide(index)}
            >
              <Image
                src={item.imageUrl}
                alt=""
                width={160}
                height={101}
                unoptimized
              />
              <span className="line-clamp-1">{item.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
