"use client";

import { useCallback, useState } from "react";

import type { HeroMediaData } from "@/src/features/admin/hero-images/types";
import { useSiteSetting } from "@/src/shared/components/site-settings-provider";
import { getWhatsAppUrl } from "@/src/shared/config/site-settings";
import { HeroSection } from "@/src/features/rihla/components/sections/hero-section";
import { BookingBar } from "@/src/features/rihla/components/sections/booking-bar";
import { ExperiencesSection } from "@/src/features/rihla/components/sections/experiences-section";
import { SubTripTypesSection } from "@/src/features/rihla/components/sections/sub-trip-types-section";
import { FeaturedTripsSection } from "@/src/features/rihla/components/sections/featured-trips-section";
import { StorySection } from "@/src/features/rihla/components/sections/story-section";
import { ProcessSection } from "@/src/features/rihla/components/sections/process-section";
import { GallerySection } from "@/src/features/rihla/components/sections/gallery-section";
import { ReviewsSection } from "@/src/features/rihla/components/sections/reviews-section";
import { BlogsSection } from "@/src/features/rihla/components/sections/blogs-section";
import { FaqSection } from "@/src/features/rihla/components/sections/faq-section";
import { CtaSection } from "@/src/features/rihla/components/sections/cta-section";

export function RihlaHomepage({
  initialHeroMedia,
}: {
  initialHeroMedia?: HeroMediaData | null;
}) {
  const [slideIndex, setSlideIndex] = useState(0);

  const whatsappNumber = useSiteSetting("site.contact.whatsappNumber");
  const whatsappHref =
    getWhatsAppUrl(whatsappNumber || "201000000000") ||
    "https://wa.me/201000000000";

  const handleSelectSlide = useCallback((index: number) => {
    setSlideIndex(index);
  }, []);

  return (
    <div id="home">
      <HeroSection
        slideIndex={slideIndex}
        onSelectSlide={handleSelectSlide}
        initialHeroMedia={initialHeroMedia}
      />

      <BookingBar />

      <ExperiencesSection />

      <SubTripTypesSection />

      <FeaturedTripsSection />

      <StorySection />

      <ProcessSection />

      <GallerySection />

      <ReviewsSection />

      <BlogsSection />

      <FaqSection />

      <CtaSection whatsappHref={whatsappHref} />
    </div>
  );
}
