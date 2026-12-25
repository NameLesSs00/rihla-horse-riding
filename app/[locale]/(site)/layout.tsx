import {
  RihlaFooter,
  RihlaHeader,
} from "@/src/features/rihla/components/rihla-layout";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <RihlaHeader />
      <main id="home" className="flex-1">
        {children}
      </main>
      <RihlaFooter />
    </>
  );
}
