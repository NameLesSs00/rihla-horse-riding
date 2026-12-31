"use client";

import { useState } from "react";
import { Camera, Sparkles, Maximize2 } from "lucide-react";
import { useTranslations } from "next-intl";
import type { TripImage } from "@/src/features/tours/types/trip";
import { GalleryLightbox } from "@/src/features/gallery/components/gallery-lightbox";
import { AppImage, LogoPlaceholder } from "@/src/shared/components/app-image";

interface TripGalleryProps {
  images: TripImage[];
}

export function TripGallery({ images }: TripGalleryProps) {
  const t = useTranslations("TripsPage.single.gallery");
  const initialPrimary = images.find((img) => img.isPrimary) || images[0];
  const [activeImage, setActiveImage] = useState<TripImage | undefined>(initialPrimary);
  const [lightboxImage, setLightboxImage] = useState<TripImage | null>(null);

  if (!images || images.length === 0 || !activeImage) {
    return (
      <div className="mb-8 flex h-[350px] w-full items-center justify-center overflow-hidden rounded-3xl border border-[#e3e6e8] bg-white shadow-sm sm:h-[450px]">
        <LogoPlaceholder fill={false} className="size-full" />
      </div>
    );
  }

  const handleOpenLightbox = (img?: TripImage) => {
    setLightboxImage(img || activeImage);
  };

  const handleNextLightbox = () => {
    if (!lightboxImage) return;
    const currentIndex = images.findIndex((img) => img.id === lightboxImage.id);
    const nextIndex = (currentIndex + 1) % images.length;
    setLightboxImage(images[nextIndex]);
  };

  const handlePrevLightbox = () => {
    if (!lightboxImage) return;
    const currentIndex = images.findIndex((img) => img.id === lightboxImage.id);
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setLightboxImage(images[prevIndex]);
  };

  // If only 1 image exists
  if (images.length === 1) {
    return (
      <>
        <div
          onClick={() => handleOpenLightbox(activeImage)}
          className="group relative mb-8 h-[320px] w-full cursor-zoom-in overflow-hidden rounded-3xl border border-[#e3e6e8] bg-[#f4f7f9] shadow-sm sm:h-[450px] lg:h-[520px]"
        >
          <AppImage
            src={activeImage.imageUrl}
            alt={t("tripPhotoAlt")}
            fill
            priority
            className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 1440px) 100vw, 1440px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-all group-hover:bg-[var(--color-ocean)]">
            <Maximize2 size={13} />
            <span>{t("viewFullscreen")}</span>
          </div>
        </div>

        {lightboxImage && (
          <GalleryLightbox
            image={lightboxImage}
            images={images}
            onClose={() => setLightboxImage(null)}
            onNext={handleNextLightbox}
            onPrev={handlePrevLightbox}
          />
        )}
      </>
    );
  }

  // Show all trip images in the thumbnail grid
  const thumbnails = images;

  return (
    <>
      <div className="mb-8 flex flex-col gap-3 sm:gap-4 lg:h-[520px] lg:flex-row">
        {/* Main Active Image Showcase (Click to zoom/view lightbox) */}
        <div
          onClick={() => handleOpenLightbox(activeImage)}
          className="group relative h-[320px] w-full cursor-zoom-in overflow-hidden rounded-3xl border border-[#e3e6e8] bg-[#f4f7f9] shadow-sm sm:h-[420px] lg:h-full lg:flex-[2.2]"
          title={t("clickToView")}
        >
          <AppImage
            src={activeImage.imageUrl}
            alt={t("featuredPhotoAlt")}
            fill
            priority
            className="object-contain transition-all duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 1024px) 100vw, 68vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />

          {/* Top Feature Pill */}
          <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[var(--color-deep-ocean)] shadow-md backdrop-blur-md">
            <Sparkles size={14} className="text-[var(--color-brand-orange)]" />
            <span>{t("verifiedExperience")}</span>
          </div>

          {/* Bottom Controls: Photo Count + Click to Zoom Pill */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-all group-hover:bg-[var(--color-ocean)]">
              <Maximize2 size={13} />
              <span className="hidden sm:inline">{t("clickToZoom")}</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <Camera size={13} />
              <span>{t("photoCount", { count: images.length })}</span>
            </div>
          </div>
        </div>

        {/* All Thumbnails Grid */}
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3 lg:w-[340px] lg:grid-cols-2 lg:auto-rows-[1fr] lg:overflow-y-auto lg:pr-1 shrink-0">
          {thumbnails.map((img, index) => {
            const isSelected = activeImage.id === img.id;

            return (
              <div
                key={img.id}
                className={`group relative h-20 sm:h-24 lg:h-full lg:min-h-[150px] w-full overflow-hidden rounded-2xl border bg-[#f4f7f9] transition-all cursor-pointer focus:outline-none ${
                  isSelected
                    ? "ring-2 ring-[var(--color-ocean)] ring-offset-2 border-transparent shadow-md"
                    : "border-[#e3e6e8] opacity-90 hover:opacity-100 hover:shadow-sm"
                }`}
                onClick={() => setActiveImage(img)}
                onDoubleClick={() => handleOpenLightbox(img)}
                aria-label={t("viewPhoto", { number: index + 1 })}
              >
                <AppImage
                  src={img.imageUrl}
                  alt={t("thumbnailAlt", { number: index + 1 })}
                  fill
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 33vw, (max-width: 1024px) 16vw, 15vw"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <GalleryLightbox
          image={lightboxImage}
          images={images}
          onClose={() => setLightboxImage(null)}
          onNext={handleNextLightbox}
          onPrev={handlePrevLightbox}
        />
      )}
    </>
  );
}
