"use client";

import { useCallback, useRef, useState, useSyncExternalStore, type FormEvent } from "react";

import { useSiteSetting } from "@/src/shared/components/site-settings-provider";
import { getWhatsAppUrl } from "@/src/shared/config/site-settings";
import { HeroSection } from "@/src/features/rihla/components/sections/hero-section";
import { BookingBar } from "@/src/features/rihla/components/sections/booking-bar";
import { ExperiencesSection } from "@/src/features/rihla/components/sections/experiences-section";
import { FeaturedTripsSection } from "@/src/features/rihla/components/sections/featured-trips-section";
import { StorySection } from "@/src/features/rihla/components/sections/story-section";
import { ProcessSection } from "@/src/features/rihla/components/sections/process-section";
import { GallerySection } from "@/src/features/rihla/components/sections/gallery-section";
import { ReviewsSection } from "@/src/features/rihla/components/sections/reviews-section";
import { BlogsSection } from "@/src/features/rihla/components/sections/blogs-section";
import { FaqSection } from "@/src/features/rihla/components/sections/faq-section";
import { CtaSection } from "@/src/features/rihla/components/sections/cta-section";
import { BookingEnquiryDialog } from "@/src/features/rihla/components/dialogs/booking-enquiry-dialog";

const subscribeNoop = () => () => {};
const getTodayIso = () => new Date().toISOString().split("T")[0];
const getServerTodayIso = () => "";

export function RihlaHomepage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [ride, setRide] = useState("Sea horseback ride");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2 riders");
  const [formRide, setFormRide] = useState("Sea horseback ride");
  const [formDate, setFormDate] = useState("");
  const [formGuests, setFormGuests] = useState("2 riders");
  const [level, setLevel] = useState("First-time rider");
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy enquiry");

  const bookingDialogRef = useRef<HTMLDialogElement>(null);

  const whatsappNumber = useSiteSetting("site.contact.whatsappNumber");
  const whatsappHref =
    getWhatsAppUrl(whatsappNumber || "201215178863") ||
    "https://wa.me/201215178863";

  const minDate = useSyncExternalStore(
    subscribeNoop,
    getTodayIso,
    getServerTodayIso,
  );

  function openBooking(nextRide?: string) {
    setFormRide(nextRide || ride);
    setFormGuests(guests);
    setFormDate(date);
    setSummary("");
    setCopyLabel("Copy enquiry");
    bookingDialogRef.current?.showModal();
  }

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSummary(
      `Experience: ${formRide}\nDate: ${formDate}\nRiders: ${formGuests}\nRiding level: ${level}${notes ? `\nPreferences: ${notes}` : ""}`,
    );
  }

  const handleSelectSlide = useCallback((index: number, nextRide: string) => {
    setSlideIndex(index);
    setRide(nextRide);
  }, []);

  return (
    <div id="home">
      <HeroSection
        slideIndex={slideIndex}
        onSelectSlide={handleSelectSlide}
        onOpenBooking={() => openBooking()}
      />

      <BookingBar
        ride={ride}
        date={date}
        guests={guests}
        minDate={minDate}
        onRideChange={setRide}
        onDateChange={setDate}
        onGuestsChange={setGuests}
        onSubmit={() => openBooking()}
      />

      <ExperiencesSection />

      <FeaturedTripsSection />

      <StorySection onOpenBooking={() => openBooking()} />

      <ProcessSection />

      <GallerySection />

      <ReviewsSection />

      <BlogsSection />

      <FaqSection />

      <CtaSection whatsappHref={whatsappHref} />

      <BookingEnquiryDialog
        dialogRef={bookingDialogRef}
        minDate={minDate}
        formRide={formRide}
        formDate={formDate}
        formGuests={formGuests}
        level={level}
        notes={notes}
        summary={summary}
        copyLabel={copyLabel}
        onFormRideChange={setFormRide}
        onFormDateChange={setFormDate}
        onFormGuestsChange={setFormGuests}
        onLevelChange={setLevel}
        onNotesChange={setNotes}
        onSubmit={handleBookingSubmit}
        onCopyLabelChange={setCopyLabel}
      />
    </div>
  );
}
