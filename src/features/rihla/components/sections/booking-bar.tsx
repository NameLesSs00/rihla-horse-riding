"use client";

import { useState, useSyncExternalStore } from "react";

import { useRouter } from "@/src/i18n/navigation";
import { useTripTypesQuery } from "@/src/features/tours/api/get-trip-types";

const subscribeNoop = () => () => {};
const getTodayIso = () => new Date().toISOString().split("T")[0];
const getServerTodayIso = () => "";

export function BookingBar() {
  const router = useRouter();
  const { data: tripTypes = [] } = useTripTypesQuery();
  const [selectedTypeId, setSelectedTypeId] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");

  const minDate = useSyncExternalStore(
    subscribeNoop,
    getTodayIso,
    getServerTodayIso,
  );

  function handleSearch() {
    const params = new URLSearchParams();

    if (selectedTypeId) {
      params.set("typeId", selectedTypeId);
    }

    if (date) {
      params.set("date", date);
    }

    if (guests) {
      params.set("guests", guests);
    }

    const query = params.toString();
    router.push(query ? `/trips?${query}` : "/trips");
  }

  return (
    <div className="wrap booking-wrap" id="ride-booking">
      <form
        className="booking"
        aria-label="Filter horseback experiences"
        onSubmit={(event) => {
          event.preventDefault();
          handleSearch();
        }}
      >
        <div className="bookfield">
          <span className="field-icon" aria-hidden="true">
            ♞
          </span>
          <div className="field-text">
            <label htmlFor="ride-type">Experience type</label>
            <select
              id="ride-type"
              value={selectedTypeId}
              onChange={(event) => setSelectedTypeId(event.target.value)}
            >
              <option value="">All experiences</option>
              {tripTypes.map((tripType) => (
                <option key={tripType.id} value={String(tripType.id)}>
                  {tripType.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bookfield">
          <span className="field-icon date" aria-hidden="true" />
          <div className="field-text">
            <label htmlFor="ride-date">Your preferred date</label>
            <input
              type="date"
              id="ride-date"
              min={minDate}
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>
        </div>

        <div className="bookfield">
          <span className="field-icon guests" aria-hidden="true" />
          <div className="field-text">
            <label htmlFor="ride-guests">Number of riders</label>
            <select
              id="ride-guests"
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
            >
              <option value="1">1 rider</option>
              <option value="2">2 riders</option>
              <option value="3">3 riders</option>
              <option value="4">4 riders</option>
              <option value="5">5+ riders</option>
            </select>
          </div>
        </div>

        <button type="submit" className="button">
          Find trips
        </button>
      </form>
    </div>
  );
}
