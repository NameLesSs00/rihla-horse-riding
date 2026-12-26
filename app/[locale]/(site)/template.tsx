import { PageTransition } from "@/src/shared/motion/page-transition";

export default function SiteTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
