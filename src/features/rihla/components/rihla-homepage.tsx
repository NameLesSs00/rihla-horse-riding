"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import { Link } from "@/src/i18n/navigation";
import { useTripsQuery } from "@/src/features/tours/api/get-trips";
import type { Trip } from "@/src/features/tours/types/trip";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { formatTripDuration } from "@/src/features/tours/utils/format-trip-duration";
import { generateTripSlug } from "@/src/features/tours/utils/slugify";

const slides = [
  {
    image: "hero-v3-sea.webp",
    kicker: "Discover Hurghada differently",
    titlePrefix: "An unforgettable adventure",
    titleAccent: "on horseback.",
    description:
      "From the crystal-clear waters of the Red Sea to the golden desert trails, discover a beautiful new side of Hurghada.",
    ride: "Sea horseback ride",
  },
  {
    image: "hero-v3-desert.webp",
    kicker: "Explore the Egyptian desert",
    titlePrefix: "Escape to the wild",
    titleAccent: "on horseback.",
    description:
      "Discover vast desert landscapes, beautiful mountain views and the freedom of riding through the golden sands.",
    ride: "Desert horseback ride",
  },
] as const;

const rideDetails = [
  {
    title: "Horse Riding in the Sea",
    label: "Red Sea experience",
    image: "sea.webp",
    description:
      "Enjoy the coastal scenery as you explore the shore and, when conditions allow, ride through the clear shallows of the Red Sea.",
    ride: "Sea horseback ride",
    items: [
      "Coastal scenery and photo opportunities",
      "Water access depends on conditions and horse wellbeing",
      "Tell us your riding level and preferred date before confirmation",
    ],
  },
  {
    title: "Horse Riding in the Desert",
    label: "Desert experience",
    image: "desert-v2.webp",
    description:
      "Discover the other side of Hurghada: sandy trails, open landscapes and distant mountain views on horseback.",
    ride: "Desert horseback ride",
    items: [
      "Desert scenery and open trails",
      "Route suited to conditions and the rider's experience",
      "Tell us your riding level and preferred date before confirmation",
    ],
  },
  {
    title: "Red Sea Coast Horse Ride",
    label: "Featured program · Sample",
    image: "hero-v2.webp",
    description:
      "A sample one-hour coastal ride for visitors who want to enjoy the sea, the beach and beautiful photo opportunities on horseback.",
    ride: "Red Sea Coast Horse Ride",
    items: [
      "Example duration: 1 hour",
      "Coastal route and water access depend on conditions",
      "Confirm availability, price, duration and arrangements with the operator",
    ],
  },
  {
    title: "Desert Explorer Horse Ride",
    label: "Featured program · Sample",
    image: "hero-v3-desert.webp",
    description:
      "A sample two-hour ride through open desert landscapes and sandy trails around Hurghada.",
    ride: "Desert Explorer Horse Ride",
    items: [
      "Example duration: 2 hours",
      "Desert route and scenic mountain views",
      "Confirm availability, price, duration and arrangements with the operator",
    ],
  },
  {
    title: "Golden Hour Horse Ride",
    label: "Featured program · Sample",
    image: "desert.webp",
    description:
      "A sample sunset horseback adventure to experience the changing colors of the desert near Hurghada.",
    ride: "Golden Hour Horse Ride",
    items: [
      "Example duration: 2 hours",
      "Proposed sunset experience, subject to confirmation",
      "Confirm availability, price, duration and arrangements with the operator",
    ],
  },
] as const;

const galleryItems = [
  {
    image: "hero.webp",
    caption: "Golden hour by the sea",
    alt: "Riders on horseback at the Red Sea coast at sunrise",
  },
  {
    image: "desert.webp",
    caption: "Desert trails",
    alt: "Riding across the desert and towards a mountain range",
  },
  {
    image: "hero-v2.webp",
    caption: "Riding the Red Sea",
    alt: "Horse trotting in the clear sea",
  },
  {
    image: "detail.webp",
    caption: "A special connection",
    alt: "A close-up view of an Arabian horse",
  },
] as const;

function RihlaReveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16, margin: "-70px" }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function getTripCategory(trip: Trip): "sea" | "desert" | null {
  const text = `${trip.tripTypeName} ${trip.name}`.toLowerCase();

  if (/sea|boat|island|snorkel|dive|cruise|marine/.test(text)) {
    return "sea";
  }

  if (/desert|safari|quad|buggy|camel|horse/.test(text)) {
    return "desert";
  }

  return null;
}

function stripHtml(value: string) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function RihlaHomepage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [filter, setFilter] = useState<"all" | "sea" | "desert">("all");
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
  const [selectedRideIndex, setSelectedRideIndex] = useState<number | null>(
    null,
  );
  const [selectedPhoto, setSelectedPhoto] = useState<
    (typeof galleryItems)[number] | null
  >(null);

  const bookingDialogRef = useRef<HTMLDialogElement>(null);
  const rideDialogRef = useRef<HTMLDialogElement>(null);
  const photoDialogRef = useRef<HTMLDialogElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const minDate = new Date().toISOString().split("T")[0];
  const slide = slides[slideIndex];
  const selectedRide =
    selectedRideIndex === null ? null : rideDetails[selectedRideIndex];
  const {
    data: backendTrips = [],
    isLoading: isTripsLoading,
    error: tripsError,
    refetch: refetchTrips,
  } = useTripsQuery({ pageSize: 100, pageNumber: 1 });
  const visibleTrips = backendTrips
    .filter(
      (trip) =>
        filter === "all" || getTripCategory(trip) === filter,
    )
    .slice(0, 3);

  function openBooking(nextRide?: string) {
    setFormRide(nextRide || ride);
    setFormGuests(guests);
    setFormDate(date);
    setSummary("");
    setCopyLabel("Copy enquiry");
    bookingDialogRef.current?.showModal();
  }

  function openRideDetails(index: number) {
    setSelectedRideIndex(index);
    rideDialogRef.current?.showModal();
  }

  function openPhoto(photo: (typeof galleryItems)[number]) {
    setSelectedPhoto(photo);
    photoDialogRef.current?.showModal();
  }

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSummary(
      `Experience: ${formRide}\nDate: ${formDate}\nRiders: ${formGuests}\nRiding level: ${level}${notes ? `\nPreferences: ${notes}` : ""}`,
    );
  }

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyLabel("Copied!");
    } catch {
      const range = document.createRange();
      const selection = window.getSelection();
      if (summaryRef.current) {
        range.selectNodeContents(summaryRef.current);
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopyLabel("Select and copy the enquiry");
    }
  }

  return (
    <div id="home">
      <section className="hero" aria-label="Featured horseback experiences">
        <div
          className="hero-bg"
          style={{
            backgroundImage: `url('/rihla/${slide.image}')`,
          }}
        />
        <div className="hero-content wrap">
          <div className="hero-text">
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
                onClick={() => openBooking()}
              >
                Plan your adventure
              </button>
            </div>
          </div>
        </div>

        <div className="hero-switcher" aria-label="Choose featured experience">
          {slides.map((item, index) => (
            <button
              type="button"
              className={`hero-slide ${slideIndex === index ? "active" : ""}`}
              aria-pressed={slideIndex === index}
              key={item.image}
              onClick={() => {
                setSlideIndex(index);
                setRide(item.ride);
              }}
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

      <div className="wrap booking-wrap" id="ride-booking">
        <div className="booking" aria-label="Find your horseback experience">
          <div className="bookfield">
            <span className="field-icon" aria-hidden="true">
              ♞
            </span>
            <div className="field-text">
              <label htmlFor="ride">Select a ride</label>
              <select
                id="ride"
                value={ride}
                onChange={(event) => setRide(event.target.value)}
              >
                <option>Sea horseback ride</option>
                <option>Desert horseback ride</option>
                <option value="Not decided yet">Help me choose</option>
              </select>
            </div>
          </div>

          <div className="bookfield">
            <span className="field-icon date" aria-hidden="true" />
            <div className="field-text">
              <label htmlFor="date">Your preferred date</label>
              <input
                type="date"
                id="date"
                min={minDate}
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
            </div>
          </div>

          <div className="bookfield">
            <span className="field-icon guests" aria-hidden="true" />
            <div className="field-text">
              <label htmlFor="guests">Number of riders</label>
              <select
                id="guests"
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
              >
                <option>1 rider</option>
                <option>2 riders</option>
                <option>3 riders</option>
                <option>4 riders</option>
                <option>5+ riders</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            className="button"
            onClick={() => openBooking()}
          >
            Plan my ride
          </button>
        </div>
      </div>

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
                  onClick={() => openRideDetails(0)}
                >
                  View experience
                </button>
                <button
                  type="button"
                  className="button"
                  onClick={() => openBooking("Sea horseback ride")}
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
                  onClick={() => openRideDetails(1)}
                >
                  View experience
                </button>
                <button
                  type="button"
                  className="button"
                  onClick={() => openBooking("Desert horseback ride")}
                >
                  Book this ride
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
      </RihlaReveal>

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
            <span className="demo-note">
              Live trip information from our booking system.
            </span>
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
            <button
              type="button"
              className="button"
              onClick={() => openBooking()}
            >
              Plan your ride
            </button>
          </div>
        </div>
      </section>
      </RihlaReveal>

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

      <RihlaReveal>
      <section id="gallery" className="gallery-sec">
        <div className="wrap">
          <div className="section-title">
            <div>
              <div className="script-label">Picture yourself here</div>
              <h2>
                Beautiful moments <span>in Hurghada.</span>
              </h2>
            </div>
            <p>
              From peaceful desert landscapes to the bright waters of the Red
              Sea, explore the adventure before your trip.
            </p>
          </div>

          <div className="gallery-grid">
            {galleryItems.map((photo) => (
              <button
                type="button"
                className="gallery-item"
                key={photo.image}
                onClick={() => openPhoto(photo)}
              >
                <Image
                  src={`/rihla/${photo.image}`}
                  alt={photo.alt}
                  loading="lazy"
                  width={900}
                  height={700}
                  unoptimized
                />
                <span>{photo.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      </RihlaReveal>

      <RihlaReveal>
      <section className="reviews" id="reviews">
        <div className="wrap">
          <div className="center-top">
            <div className="label">Guest experiences</div>
            <h2>
              What our <span className="accent">riders say</span>
            </h2>
            <p>Personal memories from adventures on horseback in Hurghada.</p>
          </div>

          <div className="review-grid">
            {[
              {
                title: "An unforgettable sea ride",
                quote:
                  "The water, the horses and the beautiful coastline made this a wonderful experience. Such a different way to enjoy Hurghada.",
                category: "Sea riding",
              },
              {
                title: "A beautiful desert adventure",
                quote:
                  "Riding through the open desert and seeing the mountains was a special part of our holiday. The scenery was absolutely stunning.",
                category: "Desert riding",
              },
              {
                title: "A moment to remember",
                quote:
                  "An amazing change from the usual beach holiday. Spending time with the horses in such a beautiful setting was a lovely memory.",
                category: "Horse riding",
              },
            ].map((review) => (
              <article className="review-card" key={review.title}>
                <div className="review-top">
                  <span className="review-stars" aria-label="Sample 5-star rating">
                    ★★★★★
                  </span>
                  <span className="review-note">Sample review</span>
                </div>
                <h3>{review.title}</h3>
                <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
                <div className="review-person">
                  <span className="review-avatar" aria-hidden="true">
                    G
                  </span>
                  <div>
                    <b>Guest review</b>
                    <small>{review.category} · Preview</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="demo-note">
            Illustrative reviews for the website design. Replace these with
            genuine customer reviews before launch.
          </p>
        </div>
      </section>
      </RihlaReveal>

      <RihlaReveal>
      <section id="faq" className="faq">
        <div className="wrap faq-layout">
          <div className="faq-text">
            <div className="label">Good to know</div>
            <h2>
              Frequently Asked <span className="accent">Questions</span>
            </h2>
            <p>
              Find answers to common questions before you saddle up and start
              your adventure.
            </p>
            <button
              type="button"
              className="button outline"
              onClick={() => openBooking()}
            >
              Ask about your ride
            </button>
            <div className="faq-visual">
              <Image
                src="/rihla/detail.webp"
                loading="lazy"
                alt="A close-up of a beautiful Arabian horse"
                width={900}
                height={700}
                unoptimized
              />
            </div>
          </div>

          <div className="faq-list">
            <details open>
              <summary>Can I ride if I&apos;ve never ridden a horse before?</summary>
              <p>
                Tell us that you&apos;re a first-time rider when planning your
                ride so the appropriate horse, route and support can be discussed
                before confirmation.
              </p>
            </details>
            <details>
              <summary>What should I wear on a horseback ride?</summary>
              <p>
                Comfortable long trousers, closed shoes and sun protection are
                sensible. Bring water and confirm the required equipment and
                helmet provision with the operator before the ride.
              </p>
            </details>
            <details>
              <summary>Will we ride into the Red Sea?</summary>
              <p>
                The sea experience is planned around the coast and shallows.
                Actual access to the water depends on weather, local conditions
                and what is appropriate for the horse and rider.
              </p>
            </details>
            <details>
              <summary>How can I check availability and prices?</summary>
              <p>
                Select your experience, preferred date and number of riders to
                prepare an enquiry. Confirm availability, pricing and trip
                arrangements directly with the operator.
              </p>
            </details>
            <details>
              <summary>Can I arrange a private ride or hotel pickup?</summary>
              <p>
                Include your hotel and preferences in the enquiry so available
                arrangements can be discussed before you book.
              </p>
            </details>
            <details>
              <summary>Is the ride available at sunset?</summary>
              <p>
                Share your preferred time with the operator. Sunset ride
                availability depends on the season, local conditions and
                confirmed arrangements.
              </p>
            </details>
            <details>
              <summary>What if the weather or sea conditions change?</summary>
              <p>
                Comfort and safety for horses and riders come first. Confirm
                suitable arrangements and any rescheduling options with the
                operator if conditions change.
              </p>
            </details>
          </div>
        </div>
      </section>
      </RihlaReveal>

      <RihlaReveal>
      <section className="cta-section">
        <div className="wrap cta-panel">
          <div>
            <div className="label">Adventure awaits</div>
            <h2>Your Hurghada holiday deserves a little adventure.</h2>
            <p>
              Choose your ride and create an unforgettable memory between the sea
              and the desert.
            </p>
          </div>
          <button
            type="button"
            className="button"
            onClick={() => openBooking()}
          >
            Book your ride
          </button>
        </div>
      </section>
      </RihlaReveal>

      <button
        type="button"
        className="floating-book visible"
        onClick={() => openBooking()}
      >
        Book a ride
      </button>

      <dialog
        className="ride-dialog"
        ref={rideDialogRef}
        aria-labelledby="rideDetailTitle"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        {selectedRide ? (
          <>
            <Image
              className="ride-detail-image"
              src={`/rihla/${selectedRide.image}`}
              alt={selectedRide.title}
              width={900}
              height={600}
              unoptimized
            />
            <button
              className="close"
              type="button"
              aria-label="Close experience details"
              onClick={() => rideDialogRef.current?.close()}
            >
              ×
            </button>
            <div className="ride-dialog-content">
              <div className="label">{selectedRide.label}</div>
              <h2 id="rideDetailTitle">{selectedRide.title}</h2>
              <p>{selectedRide.description}</p>
              <ul>
                {selectedRide.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button
                className="button"
                type="button"
                onClick={() => {
                  rideDialogRef.current?.close();
                  openBooking(selectedRide.ride);
                }}
              >
                Plan this ride
              </button>
            </div>
          </>
        ) : null}
      </dialog>

      <dialog
        ref={bookingDialogRef}
        aria-labelledby="dialogTitle"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        <div className="dialog-head">
          <h2 id="dialogTitle">Plan your horseback ride.</h2>
          <button
            className="close"
            type="button"
            aria-label="Close"
            onClick={() => bookingDialogRef.current?.close()}
          >
            ×
          </button>
        </div>
        <p className="dialog-description">
          Share your preferences to prepare a ride enquiry.
        </p>
        <form className="formgrid" onSubmit={handleBookingSubmit}>
          <label className="full">
            Experience
            <select
              value={formRide}
              onChange={(event) => setFormRide(event.target.value)}
            >
              <option>Sea horseback ride</option>
              <option>Desert horseback ride</option>
              <option>Red Sea Coast Horse Ride</option>
              <option>Desert Explorer Horse Ride</option>
              <option>Golden Hour Horse Ride</option>
              <option>Not decided yet</option>
            </select>
          </label>
          <label>
            Preferred date
            <input
              type="date"
              required
              min={minDate}
              value={formDate}
              onChange={(event) => setFormDate(event.target.value)}
            />
          </label>
          <label>
            Riders
            <select
              value={formGuests}
              onChange={(event) => setFormGuests(event.target.value)}
            >
              <option>1 rider</option>
              <option>2 riders</option>
              <option>3 riders</option>
              <option>4 riders</option>
              <option>5+ riders</option>
            </select>
          </label>
          <label className="full">
            Riding experience
            <select
              value={level}
              onChange={(event) => setLevel(event.target.value)}
            >
              <option>First-time rider</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Experienced</option>
              <option>Mixed experience levels</option>
            </select>
          </label>
          <label className="full">
            Special preferences
            <textarea
              rows={3}
              placeholder="Hotel pickup, private ride or other requests…"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </label>
          <button className="button full" type="submit">
            Prepare ride enquiry
          </button>
          <p className="notice full">
            The enquiry is prepared locally and is not sent. No reservation or
            payment is made.
          </p>
        </form>

        <div className={`result ${summary ? "show" : ""}`} role="status">
          <strong>Your ride enquiry is ready.</strong>
          <p ref={summaryRef}>{summary}</p>
          <button className="button" type="button" onClick={copyEnquiry}>
            {copyLabel}
          </button>
        </div>
      </dialog>

      <dialog
        className="lightbox"
        ref={photoDialogRef}
        aria-label="Gallery image"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        <button
          className="close"
          type="button"
          aria-label="Close image"
          onClick={() => photoDialogRef.current?.close()}
        >
          ×
        </button>
        {selectedPhoto ? (
          <Image
            src={`/rihla/${selectedPhoto.image}`}
            alt={selectedPhoto.caption}
            width={1200}
            height={800}
            unoptimized
          />
        ) : null}
      </dialog>
    </div>
  );
}
