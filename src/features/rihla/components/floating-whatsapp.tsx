"use client";

import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useSiteSetting } from "@/src/shared/components/site-settings-provider";
import { getWhatsAppUrl } from "@/src/shared/config/site-settings";

export function FloatingWhatsApp() {
  const whatsappNumber = useSiteSetting("site.contact.whatsappNumber");
  const whatsappHref =
    getWhatsAppUrl(whatsappNumber || "201215178863") ||
    "https://wa.me/201215178863";

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="floating-whatsapp-icon" />
    </a>
  );
}
