"use client";

import { useState, useMemo, useEffect } from "react";
import { CalendarDays, Clock, MoonStar, MessageCircle } from "lucide-react";

export interface CalendarDay {
  isoDate: string; // YYYY-MM-DD in Asia/Kolkata
  weekday: string; // Mon, Tue...
  dayNum: string;  // 29, 30...
  month: string;   // Nov, Dec...
  isPast: boolean;
  isToday: boolean;
}

export interface TimeSlotOption {
  label: string;
  hour24: number;
  minute: number;
}

export const SALON_TIME_SLOTS: TimeSlotOption[] = [
  { label: "10:00 AM", hour24: 10, minute: 0 },
  { label: "11:00 AM", hour24: 11, minute: 0 },
  { label: "12:00 PM", hour24: 12, minute: 0 },
  { label: "01:00 PM", hour24: 13, minute: 0 },
  { label: "02:00 PM", hour24: 14, minute: 0 },
  { label: "03:00 PM", hour24: 15, minute: 0 },
  { label: "04:00 PM", hour24: 16, minute: 0 },
  { label: "05:00 PM", hour24: 17, minute: 0 },
  { label: "06:00 PM", hour24: 18, minute: 0 },
  { label: "07:00 PM", hour24: 19, minute: 0 },
  { label: "08:00 PM", hour24: 20, minute: 0 },
];

/**
 * Resolves current Salon wall-clock date/time in IST (Asia/Kolkata)
 * so midnight UTC offsets never corrupt booking dates.
 */
export function getSalonClock() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== "literal") map[p.type] = p.value;
  }

  const year = Number(map.year);
  const month = Number(map.month);
  const day = Number(map.day);
  const hour = Number(map.hour) % 24;
  const minute = Number(map.minute);
  const todayIso = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  return { year, month, day, hour, minute, todayIso };
}

function formatDayCard(baseUtcMidday: Date, offsetDays: number, todayIso: string): CalendarDay {
  const d = new Date(baseUtcMidday.getTime() + offsetDays * 86_400_000);
  const isoDate = d.toISOString().split("T")[0];

  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "short",
  }).format(d);

  const dayNum = String(d.getUTCDate());
  const month = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
  }).format(d);

  return {
    isoDate,
    weekday,
    dayNum,
    month,
    isToday: isoDate === todayIso,
    isPast: isoDate < todayIso,
  };
}

interface BookingCalendarProps {
  selectedDate: string;
  selectedTime: string;
  onDateSelect: (isoDate: string) => void;
  onTimeSelect: (time: string) => void;
  onOffHoursChange?: (isOffHours: boolean) => void;
  hasDateError?: boolean;
  hasTimeError?: boolean;
}

export default function BookingCalendar({
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
  onOffHoursChange,
  hasDateError = false,
  hasTimeError = false,
}: BookingCalendarProps) {
  // Refresh clock once per minute so midnight rollover updates live if modal stays open
  const [minuteTick, setMinuteTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setMinuteTick((t) => t + 1), 60_000);
    return () => clearInterval(id);
  }, []);

  const salonClock = useMemo(() => {
    void minuteTick;
    return getSalonClock();
  }, [minuteTick]);

  const { year, month, day, hour, minute, todayIso } = salonClock;

  // Off-hours rule: before 09:00 AM or from 09:00 PM (21:00) onward
  const isOffHoursNow = hour >= 21 || hour < 9;
  const isSelectedLastHour = selectedTime === "08:00 PM";
  const showAfterHoursBanner = isOffHoursNow || isSelectedLastHour;

  useEffect(() => {
    onOffHoursChange?.(showAfterHoursBanner);
  }, [showAfterHoursBanner, onOffHoursChange]);

  const rollingDays = useMemo(() => {
    const baseUtcMidday = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
    return Array.from({ length: 7 }, (_, idx) => formatDayCard(baseUtcMidday, idx, todayIso));
  }, [year, month, day, todayIso]);

  // Pre-select today (or tomorrow if all of today's slots have passed) or advance past midnight
  useEffect(() => {
    if (rollingDays.length === 0) return;

    const currentMinutes = hour * 60 + minute;
    const anyTodayAvailable = SALON_TIME_SLOTS.some(
      (slot) => slot.hour24 * 60 + slot.minute > currentMinutes + 30
    );

    if (!selectedDate || selectedDate < todayIso) {
      onDateSelect(anyTodayAvailable ? rollingDays[0].isoDate : rollingDays[1].isoDate);
      if (selectedDate && selectedDate < todayIso && selectedTime) {
        onTimeSelect("");
      }
      return;
    }

    if (selectedDate === todayIso && selectedTime) {
      const matched = SALON_TIME_SLOTS.find((s) => s.label === selectedTime);
      if (matched && matched.hour24 * 60 + matched.minute <= currentMinutes + 30) {
        onTimeSelect("");
      }
    }
  }, [selectedDate, selectedTime, rollingDays, todayIso, hour, minute, onDateSelect, onTimeSelect]);

  const isSlotPassedToday = (slot: TimeSlotOption): boolean => {
    if (selectedDate !== todayIso) return false;
    const currentMinutes = hour * 60 + minute;
    return slot.hour24 * 60 + slot.minute <= currentMinutes + 30;
  };

  return (
    <div
      className="rounded-2xl p-4 sm:p-5 space-y-5"
      style={{
        background: "var(--color-onyx)",
        border: `1px solid ${
          hasDateError || hasTimeError
            ? "rgba(239, 68, 68, 0.7)"
            : "rgba(183, 110, 121, 0.25)"
        }`,
        boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.04)",
      }}
    >
      {/* ── Off-Hours / Late-Night Concierge Banner ── */}
      {showAfterHoursBanner && (
        <div
          role="status"
          className="off-hours-banner rounded-xl px-4 py-3 flex items-start gap-3"
          style={{
            background:
              "linear-gradient(135deg, rgba(183, 110, 121, 0.2) 0%, rgba(22, 163, 74, 0.16) 100%)",
            border: "1px solid rgba(212, 160, 167, 0.35)",
          }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
            style={{ background: "rgba(255, 255, 255, 0.08)", color: "#E0BFB8" }}
          >
            {isOffHoursNow ? <MoonStar size={16} /> : <MessageCircle size={16} />}
          </div>
          <p className="text-xs leading-relaxed text-white/90">
            <strong className="font-semibold text-[#E0BFB8]">
              {isOffHoursNow ? "After-Hours Priority Booking: " : "Closing-Hour Slot: "}
            </strong>
            Select your preferred slot and our stylist desk will confirm your chair promptly at{" "}
            <strong className="text-white">9:00 AM via WhatsApp</strong>.
          </p>
        </div>
      )}

      {/* ── Panel A: 7-Day Rolling Date Grid ── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E0BFB8]">
            <CalendarDays size={13} />
            1. Select Day (Next 7 Days)
          </span>
          {hasDateError && (
            <span className="text-[11px] font-medium text-red-400">Pick a date</span>
          )}
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {rollingDays.map((dayItem) => {
            const isSelected = selectedDate === dayItem.isoDate;
            return (
              <button
                key={dayItem.isoDate}
                type="button"
                disabled={dayItem.isPast}
                onClick={() => {
                  onDateSelect(dayItem.isoDate);
                  if (dayItem.isoDate === todayIso && selectedTime) {
                    const matched = SALON_TIME_SLOTS.find((s) => s.label === selectedTime);
                    const nowMins = hour * 60 + minute;
                    if (matched && matched.hour24 * 60 + matched.minute <= nowMins + 30) {
                      onTimeSelect("");
                    }
                  }
                }}
                aria-pressed={isSelected}
                className={`calendar-slot flex flex-col items-center justify-center py-2.5 px-1.5 rounded-xl border text-center ${
                  dayItem.isPast
                    ? "opacity-35 cursor-not-allowed border-white/5 bg-white/[0.02] text-white/40"
                    : isSelected
                    ? "calendar-slot-active cursor-pointer"
                    : "cursor-pointer border-white/10 bg-[#252527] text-white/85 hover:border-[rgba(183,110,121,0.55)] hover:bg-[rgba(183,110,121,0.12)]"
                }`}
              >
                <span className="text-[10px] font-medium uppercase tracking-wider opacity-80">
                  {dayItem.isToday ? "Today" : dayItem.weekday}
                </span>
                <span
                  className="text-base font-bold leading-tight my-0.5"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {dayItem.dayNum}
                </span>
                <span className="text-[10px] opacity-75">{dayItem.month}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Panel B: Time Slot Matrix ── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E0BFB8]">
            <Clock size={13} />
            2. Select Preferred Time
          </span>
          {hasTimeError && (
            <span className="text-[11px] font-medium text-red-400">Pick a time slot</span>
          )}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {SALON_TIME_SLOTS.map((slot) => {
            const disabled = isSlotPassedToday(slot);
            const isSelected = selectedTime === slot.label;

            return (
              <button
                key={slot.label}
                type="button"
                disabled={disabled}
                onClick={() => onTimeSelect(slot.label)}
                aria-pressed={isSelected}
                className={`calendar-slot py-2 px-2 rounded-xl border text-xs font-semibold ${
                  disabled
                    ? "opacity-35 cursor-not-allowed line-through border-white/5 bg-white/[0.02] text-white/45"
                    : isSelected
                    ? "calendar-slot-active cursor-pointer"
                    : "cursor-pointer border-white/10 bg-[#252527] text-white/90 hover:border-[rgba(183,110,121,0.55)] hover:bg-[rgba(183,110,121,0.12)]"
                }`}
              >
                {slot.label}
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-white/55 mt-3">
          Salon Hours: 10:00 AM – 8:00 PM daily (IST)
        </p>
      </div>
    </div>
  );
}
