export const heroSlides = [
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

export const rideDetails = [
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

export type RideDetail = (typeof rideDetails)[number];
