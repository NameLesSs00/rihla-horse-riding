"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useSiteSetting } from "@/src/shared/components/site-settings-provider";
import { getWhatsAppUrl } from "@/src/shared/config/site-settings";
import { useQuestionsQuery, type Question } from "@/src/features/faq/api/get-questions";

function FaqSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-[64px] animate-pulse rounded-[16px] border border-[#e3e6e8] bg-[#eef0f2]"
        />
      ))}
    </div>
  );
}

export function FaqPage() {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const t = useTranslations("FaqPage");
  const shouldReduceMotion = useReducedMotion();
  const { data: questions, isLoading, error, refetch } = useQuestionsQuery({
    pageSize: 100,
    pageNumber: 1,
  });
  const whatsappNumber = useSiteSetting("site.contact.whatsappNumber");
  const whatsappHref =
    getWhatsAppUrl(whatsappNumber || "201000000000") ||
    "https://wa.me/201000000000";

  const activeQuestions: Question[] = questions ?? [];

  const filteredQuestions = activeQuestions.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      item.text.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q)
    );
  });

  function isItemOpen(id: number, index: number) {
    if (openItems.size === 0 && !searchQuery.trim()) {
      return index === 0;
    }
    return openItems.has(id);
  }

  function toggleItem(id: number, currentlyOpen: boolean) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (currentlyOpen) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-white text-[#27323b]">
      {/* Page Header */}
      <section className="border-b border-[#eceff1] bg-[#fafbfc] py-10 sm:py-14 lg:py-16">
        <div className="wrap">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#68737b] sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-[#3898b8]">
              {t("breadcrumb.home")}
            </Link>
            <span className="text-[#c4ccd1]">/</span>
            <span style={{ color: "#3898b8" }}>{t("breadcrumb.faq")}</span>
          </nav>

          <motion.div
            className="mx-auto max-w-[680px] text-center"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
          >
            <div className="label">{t("hero.eyebrow")}</div>
            <h1
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                lineHeight: 1.12,
                letterSpacing: "-0.04em",
              }}
              className="font-heading font-extrabold text-[#27323b]"
            >
              {t("hero.title")}
            </h1>
            <p className="mx-auto mt-3.5 max-w-[560px] text-[15px] leading-relaxed text-[#68737b] sm:text-base">
              {t("hero.subtitle")}
            </p>

            {/* Search */}
            <div className="relative mx-auto mt-8 max-w-[520px]">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#8c979f]">
                <Search size={18} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("search.placeholder")}
                className="w-full rounded-[14px] border border-[#dce1e4] bg-white py-3.5 pl-11 pr-11 text-sm text-[#27323b] shadow-[0_6px_20px_rgba(38,50,59,0.05)] outline-none transition-all placeholder:text-[#8c979f] focus:border-[#3898b8] focus:ring-4 focus:ring-[#3898b8]/10"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={t("search.clearSearch")}
                  className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3.5 text-[#8c979f] transition-colors hover:text-[#27323b]"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Accordion List */}
      <section className="wrap py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[820px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2
              style={{ fontSize: "24px", lineHeight: 1.2, letterSpacing: "-0.025em" }}
              className="font-bold text-[#27323b]"
            >
              Common questions
            </h2>
            <span className="rounded-full border border-[#e3e6e8] bg-[#fafbfc] px-3 py-1 text-xs font-bold text-[#68737b]">
              {filteredQuestions.length}{" "}
              {filteredQuestions.length === 1 ? "answer" : "answers"}
            </span>
          </div>

          {isLoading && !questions ? (
            <FaqSkeleton />
          ) : error ? (
            <div className="rounded-[22px] border border-[#e3e6e8] bg-[#fafbfc] p-10 text-center sm:p-14">
              <h3
                style={{ fontSize: "19px", lineHeight: 1.3 }}
                className="font-bold text-[#27323b]"
              >
                FAQs could not be loaded right now
              </h3>
              <button
                type="button"
                onClick={() => void refetch()}
                style={{ color: "#ffffff" }}
                className="button mt-5 min-h-[42px] px-5 py-2.5 text-sm"
              >
                Try again
              </button>
            </div>
          ) : activeQuestions.length === 0 ? (
            <div className="rounded-[22px] border border-[#e3e6e8] bg-[#fafbfc] p-10 text-center sm:p-14">
              <h3
                style={{ fontSize: "19px", lineHeight: 1.3 }}
                className="font-bold text-[#27323b]"
              >
                No FAQs available yet
              </h3>
              <p className="mx-auto mt-2 max-w-[420px] text-sm text-[#68737b]">
                We&apos;re adding answers to our most common questions. In the
                meantime, feel free to contact our team directly.
              </p>
              <Link
                href="/contact-us"
                style={{ color: "#ffffff" }}
                className="button mt-5 min-h-[42px] px-5 py-2.5 text-sm"
              >
                Contact us
              </Link>
            </div>
          ) : filteredQuestions.length === 0 ? (
            <div className="rounded-[22px] border border-[#e3e6e8] bg-[#fafbfc] p-10 text-center sm:p-14">
              <div className="mx-auto mb-3 grid size-12 place-items-center rounded-2xl bg-[#eef8fc] text-[#3898b8]">
                <Search size={22} />
              </div>
              <h3
                style={{ fontSize: "19px", lineHeight: 1.3 }}
                className="font-bold text-[#27323b]"
              >
                {t("search.noResults")} &ldquo;{searchQuery}&rdquo;
              </h3>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                style={{ color: "#ffffff" }}
                className="button mt-5 min-h-[42px] px-5 py-2.5 text-sm"
              >
                {t("search.clearSearch")}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredQuestions.map((item, index) => {
                const isOpen = isItemOpen(item.id, index);

                return (
                  <motion.article
                    key={item.id}
                    layout
                    className={`group overflow-hidden rounded-[16px] border bg-white transition-all duration-200 ${
                      isOpen
                        ? "border-[#3898b8]/45 shadow-[0_8px_24px_rgba(38,50,59,0.06)]"
                        : "border-[#e3e6e8] shadow-[0_3px_10px_rgba(38,50,59,0.025)] hover:border-[#bde3f2]"
                    }`}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      onClick={() => toggleItem(item.id, isOpen)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6"
                    >
                      <span
                        className={`text-left text-[15px] font-bold transition-colors sm:text-base ${
                          isOpen
                            ? "text-[#3898b8]"
                            : "text-[#27323b] group-hover:text-[#3898b8]"
                        }`}
                      >
                        {item.text}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: "easeOut" }}
                        className={`shrink-0 ${
                          isOpen
                            ? "text-[#3898b8]"
                            : "text-[#8c979f] group-hover:text-[#3898b8]"
                        }`}
                      >
                        <ChevronDown size={20} strokeWidth={2.2} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`faq-answer-${item.id}`}
                          initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="border-t border-[#eceff1] bg-[#fafbfc] px-5 pb-5 pt-4 sm:px-6">
                            <p className="text-[15px] font-normal leading-7 text-[#68737b]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="cta-section">
        <div className="wrap cta-panel">
          <div>
            <div className="label">{t("support.eyebrow")}</div>
            <h2>{t("support.title")}</h2>
            <p>{t("support.subtitle")}</p>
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
    </div>
  );
}
