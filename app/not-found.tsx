import Link from "next/link";
import { MoveLeft } from "lucide-react";
import { NextIntlClientProvider } from "next-intl";

import {
  RihlaFooter,
  RihlaHeader,
} from "@/src/features/rihla/components/rihla-layout";
import "@/app/rihla.css";
import messages from "@/messages/en.json";

export default function GlobalNotFound() {
  return (
    <NextIntlClientProvider locale="en" messages={messages}>
      <div className="rihla-site flex min-h-full flex-col">
        <RihlaHeader />
        <main id="home" className="flex flex-1 items-center justify-center bg-[#fafbfc] px-4 py-20 text-center">
          <div className="max-w-md">
            <span className="font-heading text-8xl font-extrabold tracking-tight text-[#d54c36] sm:text-9xl">
              404
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#27323b] sm:text-4xl">
              Page Not Found
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#68737b]">
              Oops! The page you are looking for doesn&apos;t exist, has been
              removed, or is temporarily unavailable.
            </p>
            <div className="mt-8">
              <Link href="/en" className="button inline-flex items-center gap-2">
                <MoveLeft size={18} />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </main>
        <RihlaFooter />
      </div>
    </NextIntlClientProvider>
  );
}
