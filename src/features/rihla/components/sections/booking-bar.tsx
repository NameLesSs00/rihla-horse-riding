"use client";

interface BookingBarProps {
  ride: string;
  date: string;
  guests: string;
  minDate: string;
  onRideChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onGuestsChange: (value: string) => void;
  onSubmit: () => void;
}

export function BookingBar({
  ride,
  date,
  guests,
  minDate,
  onRideChange,
  onDateChange,
  onGuestsChange,
  onSubmit,
}: BookingBarProps) {
  return (
    <div className="wrap booking-wrap" id="ride-booking">
      <div className="booking" aria-label="Find your horseback experience">
        <div className="bookfield">
          <span className="field-icon" aria-hidden="true">
            ♞
          </span>
          <div className="field-text">
            <label htmlFor="ride">Select a ride</label>
            <select
              id="ride"
              value={ride}
              onChange={(event) => onRideChange(event.target.value)}
            >
              <option>Sea horseback ride</option>
              <option>Desert horseback ride</option>
              <option value="Not decided yet">Help me choose</option>
            </select>
          </div>
        </div>

        <div className="bookfield">
          <span className="field-icon date" aria-hidden="true" />
          <div className="field-text">
            <label htmlFor="date">Your preferred date</label>
            <input
              type="date"
              id="date"
              min={minDate}
              value={date}
              onChange={(event) => onDateChange(event.target.value)}
            />
          </div>
        </div>

        <div className="bookfield">
          <span className="field-icon guests" aria-hidden="true" />
          <div className="field-text">
            <label htmlFor="guests">Number of riders</label>
            <select
              id="guests"
              value={guests}
              onChange={(event) => onGuestsChange(event.target.value)}
            >
              <option>1 rider</option>
              <option>2 riders</option>
              <option>3 riders</option>
              <option>4 riders</option>
              <option>5+ riders</option>
            </select>
          </div>
        </div>

        <button type="button" className="button" onClick={onSubmit}>
          Plan my ride
        </button>
      </div>
    </div>
  );
}
