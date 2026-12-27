import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Soul Horses Hurghada — Hurghada Horseback Experiences",
    short_name: "Soul Horses",
    description:
      "Explore horseback riding along the Red Sea and across the Egyptian desert with Soul Horses Hurghada.",
    start_url: "/en",
    display: "standalone",
    background_color: "#fafbfc",
    theme_color: "#3898b8",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
