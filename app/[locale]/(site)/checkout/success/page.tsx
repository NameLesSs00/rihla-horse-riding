"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import {
  CheckCircle2,
  CalendarDays,
  Clock,
  Users,
  Compass,
  MapPin,
  Building,
  User,
  Mail,
  Phone,
  Globe,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useSiteSetting } from "@/src/shared/components/site-settings-provider";
import { getWhatsAppUrl } from "@/src/shared/config/site-settings";
import { useCartStore } from "@/src/store/use-cart-store";
import type { AppLocale } from "@/src/i18n/locales";
import { Reveal } from "@/src/shared/motion/reveal";

export default function CheckoutSuccessPage() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CheckoutSuccessPage");
  const { lastBooking } = useCartStore();
  const brandName =
    useSiteSetting("site.brand.name") || "Soul Horses Hurghada";
  const whatsappNumber =
    useSiteSetting("site.contact.whatsappNumber") || "201000000000";

  const whatsappMessage = (() => {
    if (!lastBooking) {
      return `Hello ${brandName}! I just submitted a booking and would like to confirm my pickup details.`;
    }

    const lines: string[] = [
      `Hello ${brandName}!`,
      `I would like to confirm my booking${lastBooking.id ? ` (#${lastBooking.id})` : ""}:`,
      "",
      `Guest Name: ${`${lastBooking.firstName} ${lastBooking.lastName}`.trim()}`,
      `Email: ${lastBooking.email}`,
      `Phone / WhatsApp: ${lastBooking.phone}`,
      `Nationality: ${lastBooking.nationality}`,
    ];

    if (lastBooking.hotelName) {
      lines.push(`Hotel: ${lastBooking.hotelName}`);
    }
    if (lastBooking.roomNo) {
      lines.push(`Room Number: ${lastBooking.roomNo}`);
    }

    lines.push("", "Booked Trips:");
    for (const trip of lastBooking.tripsBookings) {
      const slotText =
        trip.startTime && trip.endTime
          ? ` | ${trip.startTime.slice(0, 5)}–${trip.endTime.slice(0, 5)}`
          : "";
      const ridersText = `${trip.noPerson} ${trip.noPerson === 1 ? "rider" : "riders"}`;
      lines.push(
        `- ${trip.title} | ${trip.leaveDate}${slotText} | ${ridersText} | €${trip.subTotal.toFixed(2)}`,
      );
    }

    lines.push("", `Total Due on Pickup: €${lastBooking.totalPrice.toFixed(2)}`);
    return lines.join("\n");
  })();

  const whatsappHref =
    getWhatsAppUrl(whatsappNumber, whatsappMessage) ||
    `https://wa.me/201000000000?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-[#fafbfc] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
        
        {/* Celebration Header & Icon */}
        <Reveal className="flex flex-col items-center gap-4">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-[#e3e6e8] bg-[#eef8fc] text-[#3898b8] shadow-[0_12px_28px_rgba(56,152,184,0.12)] sm:h-24 sm:w-24">
            <CheckCircle2 size={46} strokeWidth={2.2} />
            <div className="absolute -top-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#3898b8] text-white shadow-xs">
              <Sparkles size={14} />
            </div>
          </div>

          <div className="flex flex-col gap-2 max-w-xl">
            <div className="inline-flex items-center justify-center gap-1.5 self-center rounded-full border border-[#e3e6e8] bg-[#eef8fc] px-3.5 py-1 text-xs font-bold text-[#3898b8]">
              <span>Booking Confirmed</span>
            </div>
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[#27323b] sm:text-4xl">
              {t("title")}
            </h1>
            <p className="text-sm leading-relaxed text-[#68737b] sm:text-base">
              {t("description")}
            </p>
          </div>
        </Reveal>

        {/* Official Voucher Ticket Card */}
        <Reveal className="w-full" delay={0.08}>
          {lastBooking ? (
            <div className="w-full overflow-hidden rounded-[28px] border border-[#e3e6e8] bg-white text-left shadow-[0_12px_36px_rgba(38,50,59,0.08)]">
            {/* Voucher Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e3e6e8] bg-[#eef8fc] px-6 py-4.5">
              <div className="flex items-center gap-2">
                {brandName ? (
                  <>
                    <span className="text-base font-extrabold tracking-tight text-[#27323b]">{brandName}</span>
                    <span className="text-[#c4ccd1]">•</span>
                  </>
                ) : null}
                <span className="text-xs font-bold uppercase tracking-wider text-[#68737b]">Travel Voucher</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#e3e6e8] bg-white px-3 py-1 text-xs font-bold text-[#3898b8]">
                  <ShieldCheck size={13} className="text-[#3898b8]" />
                  <span>Confirmed</span>
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Lead Guest Information Grid */}
              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#68737b]">
                  Lead Guest Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div className="flex items-center gap-3 rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-3">
                    <User size={16} className="shrink-0 text-[#3898b8]" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] text-[#68737b]">Guest Name</span>
                      <span className="truncate text-xs font-bold text-[#27323b] sm:text-sm">
                        {lastBooking.firstName} {lastBooking.lastName}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-3">
                    <Mail size={16} className="shrink-0 text-[#3898b8]" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] text-[#68737b]">Email</span>
                      <span className="truncate text-xs font-bold text-[#27323b] sm:text-sm">
                        {lastBooking.email}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-3">
                    <Phone size={16} className="shrink-0 text-[#3898b8]" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] text-[#68737b]">Phone / WhatsApp</span>
                      <span className="truncate text-xs font-bold text-[#27323b] sm:text-sm">
                        {lastBooking.phone}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-3">
                    <Globe size={16} className="shrink-0 text-[#3898b8]" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] text-[#68737b]">Nationality</span>
                      <span className="truncate text-xs font-bold text-[#27323b] sm:text-sm">
                        {lastBooking.nationality}
                      </span>
                    </div>
                  </div>

                  {lastBooking.hotelName && (
                    <div className="flex items-center gap-3 rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-3">
                      <Building size={16} className="shrink-0 text-[#3898b8]" />
                      <div className="flex flex-col min-w-0">
                        <span className="text-[11px] text-[#68737b]">Hotel Pickup</span>
                        <span className="truncate text-xs font-bold text-[#27323b] sm:text-sm">
                          {lastBooking.hotelName}
                        </span>
                      </div>
                    </div>
                  )}

                  {lastBooking.roomNo && (
                    <div className="flex items-center gap-3 rounded-2xl border border-[#e3e6e8] bg-[#fafbfc] p-3">
                      <MapPin size={16} className="shrink-0 text-[#3898b8]" />
                      <div className="flex flex-col min-w-0">
                        <span className="text-[11px] text-[#68737b]">Room Number</span>
                        <span className="truncate text-xs font-bold text-[#27323b] sm:text-sm">
                          Room {lastBooking.roomNo}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Reserved Excursions Cards */}
              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#68737b]">
                  Booked Excursions &amp; Tours ({lastBooking.tripsBookings.length})
                </h3>
                <div className="space-y-3">
                  {lastBooking.tripsBookings.map((trip) => (
                    <div
                      key={trip.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-[#e3e6e8] bg-white p-4 shadow-2xs transition-colors hover:border-[#bde3f2] sm:flex-row sm:items-center"
                    >
                      <div className="flex flex-col gap-1">
                        <h4 className="text-sm font-bold text-[#27323b] sm:text-base">
                          {trip.title}
                        </h4>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#68737b]">
                          <span className="flex items-center gap-1 font-medium">
                            <CalendarDays size={13} className="text-[#3898b8]" />
                            <span>{trip.leaveDate}</span>
                          </span>
                          {trip.startTime && trip.endTime ? (
                            <>
                              <span>•</span>
                              <span className="flex items-center gap-1 font-medium">
                                <Clock size={13} className="text-[#3898b8]" />
                                <span>
                                  {trip.startTime.slice(0, 5)} –{" "}
                                  {trip.endTime.slice(0, 5)}
                                </span>
                              </span>
                            </>
                          ) : null}
                          <span>•</span>
                          <span className="flex items-center gap-1 font-medium">
                            <Users size={13} className="text-[#3898b8]" />
                            <span>
                              {trip.noPerson}{" "}
                              {trip.noPerson === 1 ? "Rider" : "Riders"}
                            </span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-baseline justify-between border-t border-[#e3e6e8] pt-2 sm:flex-col sm:items-end sm:justify-center sm:border-t-0 sm:pt-0">
                        <span className="text-xs text-[#68737b] sm:text-[11px]">Subtotal</span>
                        <span className="text-lg font-black text-[#3898b8]">
                          €{trip.subTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grand Total Bar */}
              <div className="flex flex-col items-start gap-2 rounded-2xl border border-[#e3e6e8] bg-[#eef8fc] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col">
                  <span className="text-base font-extrabold text-[#27323b]">Total Due on Pickup</span>
                  <span className="text-xs text-[#68737b]">All local transfers &amp; taxes included</span>
                </div>
                <span className="shrink-0 text-2xl font-black text-[#3898b8] sm:text-3xl">
                  €{lastBooking.totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
            </div>
          ) : (
            <div className="w-full rounded-3xl border border-[#e3e6e8] bg-[#eef8fc] p-8 text-center shadow-xs">
              <p className="text-sm font-medium text-[#68737b]">
                Your booking has been received. Contact us on WhatsApp if you need pickup details.
              </p>
            </div>
          )}
        </Reveal>

        {/* Action Buttons: WhatsApp & Home */}
        <Reveal className="flex w-full flex-col items-center justify-center gap-3.5 pt-2 sm:flex-row" delay={0.14}>
          {/* Main WhatsApp Confirmation CTA */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#ffffff" }}
            className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-8 py-4 font-bold text-white shadow-lg shadow-[#25D366]/20 transition-all hover:bg-[#20bd5a] active:scale-[0.98] sm:w-auto"
          >
            <WhatsAppIcon className="size-5 text-white" />
            <span>Send Booking Info on WhatsApp</span>
          </a>

          {/* Back Home */}
          <Link
            href={`/${locale}`}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#e3e6e8] bg-white px-7 py-4 font-bold text-[#27323b] shadow-2xs transition-all hover:border-[#3898b8] hover:text-[#3898b8] active:scale-[0.98] sm:w-auto"
          >
            <Compass size={17} />
            <span>{t("backHome")}</span>
            <ArrowRight size={16} />
          </Link>
        </Reveal>

      </div>
    </div>
  );
}
