import {
  RihlaFooter,
  RihlaHeader,
} from "@/src/features/rihla/components/rihla-layout";
import { FloatingWhatsApp } from "@/src/features/rihla/components/floating-whatsapp";
import "@/app/rihla.css";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="rihla-site">
      <RihlaHeader />
      <main id="home" className="flex-1">
        {children}
      </main>
      <RihlaFooter />
      <FloatingWhatsApp />
    </div>
  );
}
