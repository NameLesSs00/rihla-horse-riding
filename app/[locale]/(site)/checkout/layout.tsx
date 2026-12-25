import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ride Enquiry",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
