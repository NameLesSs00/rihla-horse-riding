import type { Metadata } from "next";

import { RihlaHomepage } from "@/src/features/rihla/components/rihla-homepage";
import "@/app/rihla.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "Horseback Experiences in Hurghada",
    description:
      "Explore horseback riding in Hurghada along the Red Sea and across the Egyptian desert with Rihla Horse Riding.",
  };
}

export default function Home() {
  return <RihlaHomepage />;
}
