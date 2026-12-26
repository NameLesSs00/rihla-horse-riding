"use client";

import Image from "next/image";
import type { RefObject } from "react";

import type { RideDetail } from "@/src/features/rihla/data/homepage-data";

interface RideDetailsDialogProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  selectedRide: RideDetail | null;
  onPlanRide: (ride: string) => void;
}

export function RideDetailsDialog({
  dialogRef,
  selectedRide,
  onPlanRide,
}: RideDetailsDialogProps) {
  return (
    <dialog
      className="ride-dialog"
      ref={dialogRef}
      aria-labelledby="rideDetailTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      {selectedRide ? (
        <>
          <Image
            className="ride-detail-image"
            src={`/rihla/${selectedRide.image}`}
            alt={selectedRide.title}
            width={900}
            height={600}
            unoptimized
          />
          <button
            className="close"
            type="button"
            aria-label="Close experience details"
            onClick={() => dialogRef.current?.close()}
          >
            ×
          </button>
          <div className="ride-dialog-content">
            <div className="label">{selectedRide.label}</div>
            <h2 id="rideDetailTitle">{selectedRide.title}</h2>
            <p>{selectedRide.description}</p>
            <ul>
              {selectedRide.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button
              className="button"
              type="button"
              onClick={() => {
                dialogRef.current?.close();
                onPlanRide(selectedRide.ride);
              }}
            >
              Plan this ride
            </button>
          </div>
        </>
      ) : null}
    </dialog>
  );
}
