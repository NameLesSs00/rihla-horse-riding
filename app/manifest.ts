import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rihla Horse Riding — Hurghada Horseback Experiences",
    short_name: "Rihla",
    description:
      "Explore horseback riding along the Red Sea and across the Egyptian desert with Rihla Horse Riding.",
    start_url: "/en",
    display: "standalone",
    background_color: "#fafbfc",
    theme_color: "#d54c36",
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
