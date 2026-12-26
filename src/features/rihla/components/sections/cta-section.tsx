"use client";

import { Link } from "@/src/i18n/navigation";
import { WhatsAppIcon } from "@/src/shared/components/icons";
import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";

interface CtaSectionProps {
  whatsappHref: string;
}

export function CtaSection({ whatsappHref }: CtaSectionProps) {
  return (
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
          <div className="cta-actions">
            <Link href="/contact-us" className="button">
              Contact us
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="button cta-whatsapp"
            >
              <WhatsAppIcon className="cta-whatsapp-icon" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </RihlaReveal>
  );
}
