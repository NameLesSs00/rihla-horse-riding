"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, CalendarCheck } from "lucide-react";

interface AvailabilityDatePickerProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function AvailabilityDatePicker({
  selectedDate,
  onDateSelect,
}: AvailabilityDatePickerProps) {
  const locale = useLocale();
  const t = useTranslations("TripsPage.bookingModal.datePicker");
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewDate, setViewDate] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthLabel = viewDate.toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
  });
  const dayLabels = Array.from({ length: 7 }, (_, index) =>
    new Intl.DateTimeFormat(locale, { weekday: "short" }).format(
      new Date(Date.UTC(2024, 0, 7 + index)),
    ),
  );

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const isPrevDisabled =
    year === today.getFullYear() && month === today.getMonth();

  const cells: (number | null)[] = [
    ...Array(firstDayOfMonth).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  while (cells.length % 7 !== 0) cells.push(null);

  const isDisabled = (day: number): boolean => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    return date < today;
  };

  const isSelected = (day: number): boolean => {
    if (!selectedDate) return false;
    return isSameDay(new Date(year, month, day), selectedDate);
  };

  const isToday = (day: number): boolean =>
    isSameDay(new Date(year, month, day), today);

  return (
    <div className="w-full select-none">
      {/* Month navigation */}
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={prevMonth}
          disabled={isPrevDisabled}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-deep-ocean)] transition-colors hover:bg-[#eef8fc] hover:text-[var(--color-ocean)] disabled:cursor-not-allowed disabled:opacity-30"
          aria-label={t("previousMonth")}
        >
          <ChevronLeft size={18} />
        </button>
        <span className="text-sm font-bold text-[var(--color-deep-ocean)]">
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-deep-ocean)] transition-colors hover:bg-[#eef8fc] hover:text-[var(--color-ocean)]"
          aria-label={t("nextMonth")}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day headers */}
      <div className="mb-2 grid grid-cols-7 text-center">
        {dayLabels.map((d) => (
          <span
            key={d}
            className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]"
          >
            {d}
          </span>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7 gap-y-1.5 text-center">
        {cells.map((day, idx) => {
          if (!day) {
            return <div key={`empty-${idx}`} />;
          }

          const disabled = isDisabled(day);
          const selected = isSelected(day);
          const todayCell = isToday(day);

          return (
            <button
              key={day}
              type="button"
              disabled={disabled}
              onClick={() => onDateSelect(new Date(year, month, day))}
              className={`mx-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-sm font-bold transition-all sm:h-10 sm:w-10
                ${selected ? "scale-105 bg-[var(--color-ocean)] text-white shadow-md shadow-[#3898b8]/30" : ""}
                ${!selected && todayCell ? "border-2 border-[var(--color-ocean)] text-[var(--color-ocean)]" : ""}
                ${!selected && !todayCell && !disabled ? "text-[var(--color-deep-ocean)] hover:scale-105 hover:bg-[#eef8fc] hover:text-[var(--color-ocean)]" : ""}
                ${disabled ? "cursor-not-allowed font-normal text-[#e3e6e8] line-through opacity-60" : ""}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-col gap-2 border-t border-[#e3e6e8] pt-3 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1.5 font-medium text-[var(--color-ocean)]">
          <CalendarCheck size={14} className="shrink-0 text-[var(--color-ocean)]" />
          <span className="truncate">{t("dailyDepartures")}</span>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[var(--color-ocean)]" />
            <span>{t("selected")}</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#e3e6e8] line-through" />
            <span className="text-[var(--color-muted)]">{t("unavailable")}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
