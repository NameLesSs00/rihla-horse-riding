"use client";

import { useState } from "react";
import Image from "next/image";

import { useGalleryImagesQuery } from "@/src/features/gallery/api/get-gallery-images";
import {
  GalleryLightbox,
  type LightboxImageItem,
} from "@/src/features/gallery/components/gallery-lightbox";
import { RihlaReveal } from "@/src/features/rihla/components/rihla-reveal";

export function GallerySection() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(
    null,
  );
  const {
    data: backendGalleryImages = [],
    isLoading: isGalleryLoading,
    error: galleryError,
    refetch: refetchGallery,
  } = useGalleryImagesQuery(undefined, 4);

  const visibleGalleryItems: LightboxImageItem[] = backendGalleryImages.map(
    (image) => ({
      id: image.id,
      imageUrl: image.imageUrl,
    }),
  );

  const selectedPhoto =
    selectedPhotoIndex === null
      ? null
      : (visibleGalleryItems[selectedPhotoIndex] ?? null);

  return (
    <>
      <RihlaReveal>
        <section id="gallery" className="gallery-sec">
          <div className="wrap">
            <div className="section-title">
              <div>
                <div className="script-label">Picture yourself here</div>
                <h2>
                  Beautiful moments <span>in Hurghada.</span>
                </h2>
              </div>
              <p>
                From peaceful desert landscapes to the bright waters of the Red
                Sea, explore the adventure before your trip.
              </p>
            </div>

            {isGalleryLoading ? (
              <p className="demo-note">Loading gallery images...</p>
            ) : galleryError ? (
              <div className="demo-note">
                <p>Gallery images could not be loaded.</p>
                <button
                  type="button"
                  className="link"
                  onClick={() => void refetchGallery()}
                >
                  Try again
                </button>
              </div>
            ) : visibleGalleryItems.length === 0 ? (
              <p className="demo-note">No gallery images available yet.</p>
            ) : (
              <div className="gallery-grid">
                {visibleGalleryItems.map((photo, index) => (
                  <button
                    type="button"
                    className="gallery-item"
                    key={photo.id}
                    aria-label="View gallery image"
                    onClick={() => setSelectedPhotoIndex(index)}
                  >
                    <Image
                      src={photo.imageUrl}
                      alt={`Soul Horses Hurghada gallery photo ${photo.id}`}
                      loading="lazy"
                      width={900}
                      height={700}
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      </RihlaReveal>

      <GalleryLightbox
        image={selectedPhoto}
        images={visibleGalleryItems}
        onClose={() => setSelectedPhotoIndex(null)}
        onNext={() =>
          setSelectedPhotoIndex((current) =>
            current === null
              ? null
              : Math.min(visibleGalleryItems.length - 1, current + 1),
          )
        }
        onPrev={() =>
          setSelectedPhotoIndex((current) =>
            current === null ? null : Math.max(0, current - 1),
          )
        }
      />
    </>
  );
}
