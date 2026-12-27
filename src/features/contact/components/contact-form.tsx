"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import { MessageSquare, Phone, Send, User } from "lucide-react";

import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useSiteSetting } from "@/src/shared/components/site-settings-provider";
import { getWhatsAppUrl } from "@/src/shared/config/site-settings";

const formVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export function ContactForm() {
  const [form, setForm] = useState({ name: "", whatsapp: "", message: "" });
  const [error, setError] = useState("");
  const t = useTranslations("ContactPage.form");
  const heroT = useTranslations("ContactPage.hero");
  const shouldReduceMotion = useReducedMotion();
  const whatsappNumber = useSiteSetting("site.contact.whatsappNumber");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (error) setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.whatsapp.trim() || !form.message.trim()) {
      setError("Please fill in your name, WhatsApp number, and message.");
      return;
    }

    const composedMessage = `Hello Soul Horses Hurghada!\nName: ${form.name.trim()}\nWhatsApp: ${form.whatsapp.trim()}\nMessage: ${form.message.trim()}`;
    const whatsappHref =
      getWhatsAppUrl(whatsappNumber || "201000000000", composedMessage) ||
      `https://wa.me/201000000000?text=${encodeURIComponent(composedMessage)}`;

    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      variants={formVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "show"}
      viewport={{ once: true, margin: "-80px" }}
      className="rounded-[24px] border border-[#e3e6e8] bg-white p-5 shadow-[0_12px_36px_rgba(38,50,59,0.06)] sm:rounded-[28px] sm:p-8 lg:p-10"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="label">{heroT("subtitle")}</div>
        <h2 className="font-heading mt-2 text-2xl font-extrabold tracking-[-0.04em] text-[#27323b] sm:text-3xl">
          {t("title")}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#68737b] sm:text-base">
          {t("description")}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        {/* Name Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="text-sm font-bold text-[#27323b]"
          >
            {t("fields.name.label")}
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8c979f]">
              <User size={18} />
            </span>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder={t("fields.name.placeholder")}
              className="w-full rounded-[14px] border border-[#dce1e4] bg-[#fafbfc] py-3.5 pl-11 pr-4 text-sm text-[#27323b] outline-none transition-colors placeholder:text-[#8c979f] focus:border-[#3898b8] focus:bg-white focus:ring-4 focus:ring-[#3898b8]/10"
            />
          </div>
        </div>

        {/* WhatsApp Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-whatsapp"
            className="text-sm font-bold text-[#27323b]"
          >
            {t("fields.whatsapp.label")}
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8c979f]">
              <Phone size={18} />
            </span>
            <input
              id="contact-whatsapp"
              name="whatsapp"
              type="tel"
              required
              value={form.whatsapp}
              onChange={handleChange}
              placeholder={t("fields.whatsapp.placeholder")}
              className="w-full rounded-[14px] border border-[#dce1e4] bg-[#fafbfc] py-3.5 pl-11 pr-4 text-sm text-[#27323b] outline-none transition-colors placeholder:text-[#8c979f] focus:border-[#3898b8] focus:bg-white focus:ring-4 focus:ring-[#3898b8]/10"
            />
          </div>
        </div>

        {/* Message Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-message"
            className="text-sm font-bold text-[#27323b]"
          >
            {t("fields.message.label")}
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-4 text-[#8c979f]">
              <MessageSquare size={18} />
            </span>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder={t("fields.message.placeholder")}
              className="w-full resize-none rounded-[14px] border border-[#dce1e4] bg-[#fafbfc] py-3.5 pl-11 pr-4 text-sm text-[#27323b] outline-none transition-colors placeholder:text-[#8c979f] focus:border-[#3898b8] focus:bg-white focus:ring-4 focus:ring-[#3898b8]/10"
            />
          </div>
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-[#bde3f2] bg-[#eef8fc] px-4 py-2.5 text-sm font-semibold text-[#247a9a]"
          >
            {error}
          </p>
        ) : null}

        {/* Submit Button */}
        <button
          id="contact-submit-btn"
          type="submit"
          className="group mt-2 flex min-h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-6 py-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(37,211,102,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5d] active:scale-[0.99] sm:text-base"
        >
          <WhatsAppIcon className="size-4.5 text-white" />
          <span>{t("submit")}</span>
          <Send size={16} className="transition-transform group-hover:translate-x-1" />
        </button>
      </form>
    </motion.div>
  );
}
