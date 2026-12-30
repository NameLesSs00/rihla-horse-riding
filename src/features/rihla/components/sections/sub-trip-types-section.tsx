"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { animate, motion, useMotionValue } from "framer-motion";

import { Link } from "@/src/i18n/navigation";
import { useSubTripTypesQuery } from "@/src/features/tours/api/get-sub-trip-types";
import { AppImage } from "@/src/shared/components/app-image";
import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";

export function SubTripTypesSection() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const hasDraggedRef = useRef(false);
  const x = useMotionValue(0);
  const [maxDrag, setMaxDrag] = useState(0);

  const {
    data: subTripTypes = [],
    isLoading,
    error,
    refetch,
  } = useSubTripTypesQuery();

  useEffect(() => {
    function measure() {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxDrag(overflow);
      if (x.get() < -overflow) {
        x.set(-overflow);
      }
    }

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [subTripTypes.length, x]);

  function scrollByDirection(direction: -1 | 1) {
    const viewport = viewportRef.current;
    if (!viewport || maxDrag <= 0) return;
    const step = Math.max(290, Math.round(viewport.clientWidth * 0.72));
    const current = x.get();
    const target = Math.max(-maxDrag, Math.min(0, current - direction * step));
    animate(x, target, {
      type: "spring",
      stiffness: 260,
      damping: 30,
    });
  }

  return (
    <RihlaReveal>
      <section
        id="sub-experiences"
        className="border-t border-[#edf0f2] bg-[#fafbfc] py-16 sm:py-20"
      >
        <div className="wrap">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end">
            <div className="max-w-[620px]">
              <div className="label">Tailored for every rider</div>
              <h2>
                Experiences <span className="accent">designed for you.</span>
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#68737b] sm:text-base">
                Drag or swipe through every ride style — from turquoise Red Sea
                rides and sunset beach trails to desert horseback adventures and
                camel rides.
              </p>
            </div>

            {subTripTypes.length > 0 && maxDrag > 0 ? (
              <div className="flex items-center gap-2.5 self-start lg:self-end">
                <button
                  type="button"
                  onClick={() => scrollByDirection(-1)}
                  aria-label="Scroll experiences left"
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#dce1e4] bg-white text-[#27323b] shadow-xs transition-all hover:border-[#3898b8] hover:bg-[#eef8fc] hover:text-[#3898b8] active:scale-95"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByDirection(1)}
                  aria-label="Scroll experiences right"
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#dce1e4] bg-white text-[#27323b] shadow-xs transition-all hover:border-[#3898b8] hover:bg-[#eef8fc] hover:text-[#3898b8] active:scale-95"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            ) : null}
          </div>

          {isLoading ? (
            <div className="flex gap-5 overflow-hidden">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-[310px] w-[270px] shrink-0 animate-pulse rounded-[22px] border border-[#e3e6e8] bg-white sm:w-[300px]"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-[#e3e6e8] bg-white p-6 text-center">
              <p className="text-sm text-[#68737b]">
                Experiences could not be loaded right now.
              </p>
              <button
                type="button"
                className="link mt-2 text-sm"
                onClick={() => void refetch()}
              >
                Try again
              </button>
            </div>
          ) : subTripTypes.length === 0 ? (
            <p className="demo-note">
              No ride categories available yet. Check back soon.
            </p>
          ) : (
            <div ref={viewportRef} className="overflow-hidden py-2">
              <motion.div
                ref={trackRef}
                style={{ x }}
                drag={maxDrag > 0 ? "x" : false}
                dragConstraints={{ left: -maxDrag, right: 0 }}
                dragElastic={0.08}
                dragMomentum={true}
                onDragStart={() => {
                  hasDraggedRef.current = true;
                }}
                onDragEnd={() => {
                  window.setTimeout(() => {
                    hasDraggedRef.current = false;
                  }, 120);
                }}
                className={`flex w-max gap-5 select-none ${
                  maxDrag > 0 ? "cursor-grab active:cursor-grabbing" : ""
                }`}
              >
                {subTripTypes.map((subType) => {
                  const href = subType.tripTypeId
                    ? `/trips?typeId=${subType.tripTypeId}&subTripTypeId=${subType.id}`
                    : `/trips?subTripTypeId=${subType.id}`;

                  return (
                    <Link
                      key={subType.id}
                      href={href}
                      draggable={false}
                      onClick={(event) => {
                        if (hasDraggedRef.current) {
                          event.preventDefault();
                        }
                      }}
                      className="group flex w-[270px] shrink-0 flex-col overflow-hidden rounded-[22px] border border-[#e1e5e7] bg-white shadow-[0_8px_24px_rgba(38,50,59,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#bde3f2] hover:shadow-[0_14px_32px_rgba(56,152,184,0.14)] sm:w-[300px] lg:w-[315px]"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eef8fc]">
                        <AppImage
                          src={subType.imageUrl}
                          alt={subType.name}
                          fill
                          sizes="(max-width: 640px) 270px, 315px"
                          className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {subType.tripTypeName ? (
                          <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#27323b] shadow-xs backdrop-blur-xs">
                            {subType.tripTypeName}
                          </span>
                        ) : null}
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                        <div>
                          <h3 className="line-clamp-2 text-lg font-extrabold leading-snug text-[#27323b] transition-colors group-hover:text-[#3898b8]">
                            {subType.name}
                          </h3>
                        </div>

                        <div className="flex items-center justify-between border-t border-[#edf0f2] pt-3.5 text-sm font-bold text-[#3898b8]">
                          <span>Explore rides</span>
                          <ArrowRight
                            size={16}
                            className="transition-transform duration-200 group-hover:translate-x-1"
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </motion.div>
            </div>
          )}
        </div>
      </section>
    </RihlaReveal>
  );
}
