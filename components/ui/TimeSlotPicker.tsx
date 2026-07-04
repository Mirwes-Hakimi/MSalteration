"use client";

import { formatDateLabel, type TimeSlotOption } from "@/lib/time-slots";
import { cn } from "@/lib/cn";

interface TimeSlotPickerProps {
  dates: string[];
  selectedDate: string | null;
  onDateChange: (date: string) => void;
  slots: TimeSlotOption[];
  selectedSlotId: string | null;
  onSlotChange: (slotId: string) => void;
}

// Lets the customer choose a pickup date and one of the fixed 2-hour
// time windows. Used in the booking flow's scheduling step.
export default function TimeSlotPicker({
  dates,
  selectedDate,
  onDateChange,
  slots,
  selectedSlotId,
  onSlotChange,
}: TimeSlotPickerProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy-900">
          Choose a pickup date
        </h3>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {dates.map((date) => {
            const isSelected = date === selectedDate;
            return (
              <button
                key={date}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onDateChange(date)}
                className={cn(
                  "shrink-0 rounded-md border px-4 py-2 text-sm font-medium transition-colors",
                  isSelected
                    ? "border-navy-900 bg-navy-900 text-cream-50"
                    : "border-cream-200 bg-cream-50 text-ink-900 hover:border-navy-700"
                )}
              >
                {formatDateLabel(date)}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy-900">
          Choose a 2-hour window
        </h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {slots.map((slot) => {
            const isSelected = slot.id === selectedSlotId;
            return (
              <button
                key={slot.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSlotChange(slot.id)}
                className={cn(
                  "rounded-md border px-3 py-2 text-sm font-medium transition-colors",
                  isSelected
                    ? "border-navy-900 bg-navy-900 text-cream-50"
                    : "border-cream-200 bg-cream-50 text-ink-900 hover:border-navy-700"
                )}
              >
                {slot.startTime} – {slot.endTime}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
