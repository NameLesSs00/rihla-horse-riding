"use client";

import Image from "next/image";

import { Link } from "@/src/i18n/navigation";
import { useQuestionsQuery } from "@/src/features/faq/api/get-questions";
import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";

export function FaqSection() {
  const {
    data: backendQuestions = [],
    isLoading: isFaqLoading,
    error: faqError,
    refetch: refetchFaq,
  } = useQuestionsQuery({ pageSize: 6, pageNumber: 1 });

  return (
    <RihlaReveal>
      <section id="faq" className="faq">
        <div className="wrap faq-layout">
          <div className="faq-text">
            <div className="label">Good to know</div>
            <h2>
              Frequently Asked <span className="accent">Questions</span>
            </h2>
            <p>
              Find answers to common questions before you saddle up and start
              your adventure.
            </p>
            <Link href="/faq" className="button outline">
              Ask about your ride
            </Link>
            <div className="faq-visual">
              <Image
                src="/rihla/detail.webp"
                loading="lazy"
                alt="A close-up of a beautiful Arabian horse"
                width={900}
                height={700}
                unoptimized
              />
            </div>
          </div>

          <div className="faq-list">
            {isFaqLoading ? (
              <p className="demo-note">Loading FAQs...</p>
            ) : faqError ? (
              <div className="demo-note">
                <p>FAQs could not be loaded.</p>
                <button
                  type="button"
                  className="link"
                  onClick={() => void refetchFaq()}
                >
                  Try again
                </button>
              </div>
            ) : backendQuestions.length === 0 ? (
              <p className="demo-note">No FAQs available yet.</p>
            ) : (
              backendQuestions.slice(0, 6).map((question, index) => (
                <details key={question.id} open={index === 0}>
                  <summary>{question.text}</summary>
                  <p>{question.answer}</p>
                </details>
              ))
            )}
          </div>
        </div>
      </section>
    </RihlaReveal>
  );
}
