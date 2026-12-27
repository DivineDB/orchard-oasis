"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { EDITORIAL_EASE } from "@/components/explore/ExploreMotion";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function toIsoDate(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function formatReadable(iso: string): string {
  const parts = iso.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return iso;
  const [y, m, d] = parts;
  return `${d} ${MONTHS[m - 1].slice(0, 3)} ${y}`;
}

interface EditorialDatePickerProps {
  id?: string;
  name?: string;
  label: string;
  placeholder?: string;
  value: string;
  minDate?: string;
  align?: "left" | "right";
  variant?: "underline" | "cell";
  onChange: (value: string) => void;
}

/**
 * Custom editorial calendar date picker matching Orchard Oasis's warm minimal theme.
 * Zero native browser date popup. All `new Date()` reads run inside useEffect or click handlers.
 */
export function EditorialDatePicker({
  id,
  name,
  label,
  placeholder = "Select date",
  value,
  minDate,
  align = "left",
  variant = "underline",
  onChange,
}: EditorialDatePickerProps) {
  const [open, setOpen] = useState(false);
  const [todayIso] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    const now = new Date();
    return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
  });
  const [viewYear, setViewYear] = useState<number>(() => {
    if (value) return Number(value.split("-")[0]) || 2026;
    if (minDate) return Number(minDate.split("-")[0]) || 2026;
    return typeof window === "undefined" ? 2026 : new Date().getFullYear();
  });
  const [viewMonth, setViewMonth] = useState<number>(() => {
    if (value) return (Number(value.split("-")[1]) || 1) - 1;
    if (minDate) return (Number(minDate.split("-")[1]) || 1) - 1;
    return typeof window === "undefined" ? 0 : new Date().getMonth();
  });
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const effectiveMin = minDate || todayIso;

  const calendarCells = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number; iso: string } | null> = [];
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, iso: toIsoDate(viewYear, viewMonth, d) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  return (
    <div
      ref={rootRef}
      className={`relative ${variant === "cell" ? "px-4 sm:px-5 py-3.5 sm:py-4" : ""}`}
    >
      <label
        htmlFor={id}
        className={`block text-[9.5px] font-sans font-medium uppercase tracking-[0.2em] text-[#787166] ${
          variant === "cell" ? "mb-1" : "mb-1.5"
        }`}
      >
        {label}
      </label>
      {name && <input type="hidden" name={name} value={value} />}

      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={
          variant === "cell"
            ? "w-full flex items-center justify-between gap-2 bg-transparent border-0 p-0 text-left text-[15px] font-editorial focus:outline-none cursor-pointer"
            : "w-full flex items-center justify-between gap-2 bg-transparent border-0 border-b border-wire-ink/40 rounded-none px-0 py-2.5 text-left text-[15px] font-editorial focus:outline-none focus:border-wire-ink transition-colors cursor-pointer"
        }
      >
        <span className={value ? "text-wire-ink tabular-nums" : "text-[#a8a49c]"}>
          {value ? formatReadable(value) : placeholder}
        </span>
        <Calendar
          className="w-4 h-4 text-wire-muted shrink-0"
          strokeWidth={1.4}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={`${label} calendar`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className={`absolute ${align === "right" ? "left-0 sm:left-auto sm:right-0" : "left-0"} top-[calc(100%+6px)] z-50 w-[290px] max-w-[calc(100vw-2rem)] bg-[#faf8f4] border border-wire-border shadow-[0_14px_34px_rgba(28,27,25,0.09)] p-4 space-y-3`}
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-wire-border/70">
              <button
                type="button"
                onClick={prevMonth}
                aria-label="Previous month"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-wire-ink hover:bg-[#efece4] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <span className="font-editorial text-[15.5px] text-wire-ink">
                {MONTHS[viewMonth]} {viewYear}
              </span>
              <button
                type="button"
                onClick={nextMonth}
                aria-label="Next month"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-wire-ink hover:bg-[#efece4] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((day) => (
                <span
                  key={day}
                  className="text-[10px] font-mono uppercase tracking-[0.06em] text-[#8c8a84] py-1"
                >
                  {day}
                </span>
              ))}
            </div>

            {/* Days */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {calendarCells.map((cell, idx) => {
                if (!cell) return <span key={`empty-${idx}`} />;
                const isDisabled = Boolean(effectiveMin && cell.iso < effectiveMin);
                const isSelected = value === cell.iso;
                const isToday = todayIso === cell.iso;
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => {
                      onChange(cell.iso);
                      setOpen(false);
                    }}
                    className={`h-8 w-8 mx-auto rounded-full font-editorial text-[13.5px] tabular-nums transition-colors ${
                      isSelected
                        ? "bg-wire-ink text-[#faf8f4]"
                        : isDisabled
                          ? "text-[#c4c0b6] cursor-not-allowed"
                          : "text-wire-ink hover:bg-[#efece4] cursor-pointer"
                    } ${isToday && !isSelected ? "underline underline-offset-4" : ""}`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            {value && (
              <div className="pt-2 border-t border-wire-border/70 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onChange("");
                    setOpen(false);
                  }}
                  className="text-[10px] uppercase tracking-[0.14em] text-[#7c7972] hover:text-wire-ink transition-colors cursor-pointer"
                >
                  Clear
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

