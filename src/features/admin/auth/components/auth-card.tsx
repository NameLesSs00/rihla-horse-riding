import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Compass, ShieldCheck, Sparkles, Zap } from "lucide-react";

function SoulHorsesMark({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src="/brand/soul-horses-mark.png"
        alt="Soul Horses Hurghada"
        width={68}
        height={68}
        className="h-[60px] w-[60px] shrink-0 object-contain"
        priority
        unoptimized
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-2xl font-extrabold tracking-[-0.03em] ${
            dark ? "text-[#27323b]" : "text-white"
          }`}
        >
          Soul Horses
        </span>
        <span
          className={`mt-1 text-[9px] font-bold uppercase tracking-[0.14em] ${
            dark ? "text-[#68737b]" : "text-white/80"
          }`}
        >
          Hurghada
        </span>
      </span>
    </span>
  );
}

export function AuthCard({
  children,
  eyebrow,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="grid min-h-screen w-full bg-[#fafbfc] lg:grid-cols-[1.1fr_0.9fr]">
      {/* Left Side: Visual Hero Image & Soul Horses Branding */}
      <div className="relative hidden min-h-screen overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <Image
          src="/rihla/hero-v3-sea.webp"
          alt="Soul Horses Hurghada"
          fill
          priority
          sizes="55vw"
          className="object-cover object-[center_20%]"
        />

        {/* Slate Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1f2933]/92 via-[#1f2933]/55 to-[#1f2933]/30"
        />

        {/* Top Bar: Soul Horses Brand Mark */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link href="/" className="transition-opacity hover:opacity-90">
            <SoulHorsesMark />
          </Link>
        </div>

        {/* Bottom Content */}
        <div className="relative z-10 max-w-[540px]">
          <h1 className="font-heading text-4xl font-extrabold leading-[1.1] tracking-tight xl:text-5xl">
            Manage unforgettable horseback experiences in Hurghada.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-white/80 xl:text-lg">
            Administration console for sea and desert rides, bookings, gallery
            moments, reviews, FAQs, and site settings.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-white/90">
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
              <Zap size={13} className="text-[#bae6f7]" />
              <span>Real-Time Bookings</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
              <Compass size={13} className="text-[#bae6f7]" />
              <span>Rides &amp; Gallery</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
              <ShieldCheck size={13} className="text-emerald-300" />
              <span>Secure Session</span>
            </span>
          </div>
        </div>
      </div>

      {/* Right Side: Clean Form Card */}
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#fafbfc] p-6 sm:p-10 lg:p-12">
        <div className="w-full max-w-[440px]">
          {/* Mobile Brand Mark */}
          <div className="mb-8 flex items-center justify-center lg:hidden">
            <Link href="/" className="transition-opacity hover:opacity-90">
              <SoulHorsesMark dark />
            </Link>
          </div>

          <div className="rounded-[24px] border border-[#e3e6e8] bg-white p-7 shadow-[0_14px_40px_rgba(38,50,59,0.06)] sm:p-9">
            <div className="mb-7">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#bde3f2] bg-[#eef8fc] px-3 py-1 text-xs font-bold text-[#3898b8]">
                <Sparkles size={12} />
                <span>{eyebrow}</span>
              </div>
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#27323b] sm:text-3xl">
                {title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#68737b] sm:text-sm">
                {subtitle}
              </p>
            </div>

            {children}
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#68737b] transition-colors hover:text-[#3898b8]"
            >
              <ArrowLeft size={13} />
              <span>Back to public website</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
