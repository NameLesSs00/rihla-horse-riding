"use client";

import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getHttpUrl,
  getSiteSetting,
} from "@/src/shared/config/site-settings";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_VIEWPORT,
} from "@/src/shared/motion/motion-config";

export function ContactMap() {
  const t = useTranslations("ContactPage.map");
  const settings = useSiteSettings();
  const address =
    getSiteSetting(settings, "site.contact.address.full") ||
    "Hurghada, Red Sea, Egypt";
  const mapsUrl =
    getHttpUrl(getSiteSetting(settings, "site.contact.mapsUrl")) ||
    "https://www.google.com/maps/search/?api=1&query=Hurghada%2C%20Red%20Sea%2C%20Egypt";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
      className="relative overflow-hidden rounded-[22px] border border-[#e3e6e8] bg-white shadow-[0_8px_24px_rgba(38,50,59,0.05)]"
    >
      <iframe
        id="contact-map"
        title={t("title")}
        src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
        width="100%"
        height="320"
        style={{ border: 0, display: "block" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      {/* Floating Location Pill */}
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-[#e3e6e8] bg-white/95 px-3.5 py-2 shadow-md backdrop-blur-md transition-colors hover:border-[#3898b8]"
      >
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#3898b8] text-white">
          <MapPin size={12} />
        </span>
        <span className="truncate text-xs font-bold text-[#27323b]">
          Soul Horses Hurghada · {address}
        </span>
      </a>
    </motion.div>
  );
}
