"use client";

import { useRef, type FormEvent, type RefObject } from "react";

interface BookingEnquiryDialogProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  minDate: string;
  formRide: string;
  formDate: string;
  formGuests: string;
  level: string;
  notes: string;
  summary: string;
  copyLabel: string;
  onFormRideChange: (value: string) => void;
  onFormDateChange: (value: string) => void;
  onFormGuestsChange: (value: string) => void;
  onLevelChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCopyLabelChange: (label: string) => void;
}

export function BookingEnquiryDialog({
  dialogRef,
  minDate,
  formRide,
  formDate,
  formGuests,
  level,
  notes,
  summary,
  copyLabel,
  onFormRideChange,
  onFormDateChange,
  onFormGuestsChange,
  onLevelChange,
  onNotesChange,
  onSubmit,
  onCopyLabelChange,
}: BookingEnquiryDialogProps) {
  const summaryRef = useRef<HTMLParagraphElement>(null);

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(summary);
      onCopyLabelChange("Copied!");
    } catch {
      const range = document.createRange();
      const selection = window.getSelection();
      if (summaryRef.current) {
        range.selectNodeContents(summaryRef.current);
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      onCopyLabelChange("Select and copy the enquiry");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="dialogTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      <div className="dialog-head">
        <h2 id="dialogTitle">Plan your horseback ride.</h2>
        <button
          className="close"
          type="button"
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
      </div>
      <p className="dialog-description">
        Share your preferences to prepare a ride enquiry.
      </p>
      <form className="formgrid" onSubmit={onSubmit}>
        <label className="full">
          Experience
          <select
            value={formRide}
            onChange={(event) => onFormRideChange(event.target.value)}
          >
            <option>Sea horseback ride</option>
            <option>Desert horseback ride</option>
            <option>Red Sea Coast Horse Ride</option>
            <option>Desert Explorer Horse Ride</option>
            <option>Golden Hour Horse Ride</option>
            <option>Not decided yet</option>
          </select>
        </label>
        <label>
          Preferred date
          <input
            type="date"
            required
            min={minDate}
            value={formDate}
            onChange={(event) => onFormDateChange(event.target.value)}
          />
        </label>
        <label>
          Riders
          <select
            value={formGuests}
            onChange={(event) => onFormGuestsChange(event.target.value)}
          >
            <option>1 rider</option>
            <option>2 riders</option>
            <option>3 riders</option>
            <option>4 riders</option>
            <option>5+ riders</option>
          </select>
        </label>
        <label className="full">
          Riding experience
          <select
            value={level}
            onChange={(event) => onLevelChange(event.target.value)}
          >
            <option>First-time rider</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Experienced</option>
            <option>Mixed experience levels</option>
          </select>
        </label>
        <label className="full">
          Special preferences
          <textarea
            rows={3}
            placeholder="Hotel pickup, private ride or other requests…"
            value={notes}
            onChange={(event) => onNotesChange(event.target.value)}
          />
        </label>
        <button className="button full" type="submit">
          Prepare ride enquiry
        </button>
        <p className="notice full">
          The enquiry is prepared locally and is not sent. No reservation or
          payment is made.
        </p>
      </form>

      <div className={`result ${summary ? "show" : ""}`} role="status">
        <strong>Your ride enquiry is ready.</strong>
        <p ref={summaryRef}>{summary}</p>
        <button className="button" type="button" onClick={copyEnquiry}>
          {copyLabel}
        </button>
      </div>
    </dialog>
  );
}
