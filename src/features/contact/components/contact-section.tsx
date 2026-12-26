"use client";

import { ContactBreadcrumb } from "./contact-breadcrumb";
import { ContactForm } from "./contact-form";
import { ContactHero } from "./contact-hero";
import { ContactInfo } from "./contact-info";
import { ContactMap } from "./contact-map";
import { ContactSocial } from "./contact-social";

export function ContactSection() {
  return (
    <div className="min-h-screen bg-[#fafbfc]">
      <ContactHero />

      <section className="wrap py-10 sm:py-14 lg:py-16">
        <ContactBreadcrumb />
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-8">
          <ContactForm />

          <div className="flex flex-col gap-5">
            <ContactInfo />
            <ContactMap />
            <ContactSocial />
          </div>
        </div>
      </section>
    </div>
  );
}
