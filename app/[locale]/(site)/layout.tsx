"use client";

import { Footer } from "@/src/features/layout/footer/footer";
import { Header } from "@/src/features/layout/header/header";
import {
  RihlaFooter,
  RihlaHeader,
} from "@/src/features/rihla/components/rihla-layout";
import { WhatsAppButton } from "@/src/components/whatsapp-button";
import { RevealOnView } from "@/src/components/reveal-on-view";
import { usePathname } from "@/src/i18n/navigation";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  if (pathname === "/") {
    return (
      <div className="rihla-site">
        <RihlaHeader />
        <main id="home" className="flex-1">
          {children}
        </main>
        <RihlaFooter />
      </div>
    );
  }

  return (
    <>
      <Header />
      <main id="home" className="flex-1">
        {children}
      </main>
      <WhatsAppButton />
      <RevealOnView className="w-full">
        <Footer />
      </RevealOnView>
    </>
  );
}
