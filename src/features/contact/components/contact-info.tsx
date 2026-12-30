"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import type { ComponentType, SVGProps } from "react";

import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getHttpUrl,
  getMailtoHref,
  getSiteSetting,
  getTelHref,
  getWhatsAppUrl,
} from "@/src/shared/config/site-settings";
import {
  staggerGridVariants,
  staggerItemVariants,
  MOTION_VIEWPORT,
} from "@/src/shared/motion/motion-config";

type ContactCard = {
  id: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  href: string;
  accent?: "whatsapp";
};

export function ContactInfo() {
  const t = useTranslations("ContactPage.info");
  const settings = useSiteSettings();

  const whatsappRaw =
    getSiteSetting(settings, "site.contact.whatsappNumber") || "201000000000";
  const whatsappHref =
    getWhatsAppUrl(whatsappRaw) || "https://wa.me/201000000000";
  const phoneDisplay =
    getSiteSetting(settings, "site.contact.phones.primaryDisplay") ||
    getSiteSetting(settings, "site.contact.phones.primary");
  const phoneHref = getTelHref(
    getSiteSetting(settings, "site.contact.phones.primary"),
  );
  const secondaryPhoneDisplay =
    getSiteSetting(settings, "site.contact.phones.secondaryDisplay") ||
    getSiteSetting(settings, "site.contact.phones.secondary");
  const secondaryPhoneHref = getTelHref(
    getSiteSetting(settings, "site.contact.phones.secondary"),
  );
  const email = getSiteSetting(settings, "site.contact.emails.primary");
  const emailHref = getMailtoHref(email);
  const secondaryEmail = getSiteSetting(
    settings,
    "site.contact.emails.secondary",
  );
  const secondaryEmailHref = getMailtoHref(secondaryEmail);
  const address =
    getSiteSetting(settings, "site.contact.address.full") ||
    "Hurghada, Red Sea, Egypt";
  const mapsUrl =
    getHttpUrl(getSiteSetting(settings, "site.contact.mapsUrl")) ||
    "https://www.google.com/maps/search/?api=1&query=Hurghada%2C%20Red%20Sea%2C%20Egypt";

  const cards: ContactCard[] = [
    {
      id: "whatsapp",
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: "Chat with our team",
      href: whatsappHref,
      accent: "whatsapp",
    },
    ...(phoneDisplay && phoneHref
      ? [
          {
            id: "phone",
            icon: Phone,
            label: "Phone",
            value: phoneDisplay,
            href: phoneHref,
          },
        ]
      : []),
    ...(secondaryPhoneDisplay &&
    secondaryPhoneHref &&
    secondaryPhoneHref !== phoneHref
      ? [
          {
            id: "phone-secondary",
            icon: Phone,
            label: "Bookings Phone",
            value: secondaryPhoneDisplay,
            href: secondaryPhoneHref,
          },
        ]
      : []),
    ...(email && emailHref
      ? [
          {
            id: "email",
            icon: Mail,
            label: "Email",
            value: email,
            href: emailHref,
          },
        ]
      : []),
    ...(secondaryEmail && secondaryEmailHref && secondaryEmailHref !== emailHref
      ? [
          {
            id: "email-secondary",
            icon: Mail,
            label: "Bookings Email",
            value: secondaryEmail,
            href: secondaryEmailHref,
          },
        ]
      : []),
    {
      id: "location",
      icon: MapPin,
      label: t("location.label"),
      value: address,
      href: mapsUrl,
    },
  ];

  return (
    <motion.div
      variants={staggerGridVariants}
      initial="hidden"
      whileInView="show"
      viewport={MOTION_VIEWPORT}
      className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        const opensNewTab = card.href.startsWith("http");
        const isWhatsApp = card.accent === "whatsapp";

        return (
          <motion.a
            key={card.id}
            variants={staggerItemVariants}
            href={card.href}
            target={opensNewTab ? "_blank" : undefined}
            rel={opensNewTab ? "noopener noreferrer" : undefined}
            className="group flex min-h-[92px] items-center gap-3.5 rounded-[20px] border border-[#e3e6e8] bg-white p-4 shadow-[0_6px_20px_rgba(38,50,59,0.04)] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#bde3f2] hover:shadow-[0_12px_28px_rgba(38,50,59,0.08)]"
          >
            <span
              className={`flex size-11 shrink-0 items-center justify-center rounded-[14px] transition-colors ${
                isWhatsApp
                  ? "bg-[#f0fdf4] text-[#25d366] group-hover:bg-[#25d366] group-hover:text-white"
                  : "bg-[#eef8fc] text-[#3898b8] group-hover:bg-[#3898b8] group-hover:text-white"
              }`}
            >
              <Icon className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#8c979f]">
                {card.label}
              </span>
              <span className="mt-0.5 block truncate text-sm font-bold leading-snug text-[#27323b] transition-colors group-hover:text-[#3898b8]">
                {card.value}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 shrink-0 text-[#c4ccd1] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#3898b8]"
            />
          </motion.a>
        );
      })}
    </motion.div>
  );
}
