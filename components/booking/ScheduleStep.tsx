"use client";

import { useMemo } from "react";
import TimeSlotPicker from "@/components/ui/TimeSlotPicker";
import { getAvailablePickupDates, TIME_SLOTS } from "@/lib/time-slots";
import type { PickupSlot } from "@/lib/types";

interface ScheduleStepProps {
  value: PickupSlot | null;
  onChange: (value: PickupSlot) => void;
}

// Step (c): choose a pickup date and 2-hour time window.
export default function ScheduleStep({ value, onChange }: ScheduleStepProps) {
  const dates = useMemo(() => getAvailablePickupDates(), []);

  return (
    <div>
      <h2 className="text-lg font-semibold text-navy-900">
        When should we pick up your garment?
      </h2>
      <div className="mt-4">
        <TimeSlotPicker
          dates={dates}
          selectedDate={value?.date ?? null}
          onDateChange={(date) => {
            onChange({
              date,
              startTime: value?.startTime ?? "",
              endTime: value?.endTime ?? "",
            });
          }}
          slots={TIME_SLOTS}
          selectedSlotId={
            TIME_SLOTS.find(
              (s) =>
                s.startTime === value?.startTime && s.endTime === value?.endTime
            )?.id ?? null
          }
          onSlotChange={(slotId) => {
            const slot = TIME_SLOTS.find((s) => s.id === slotId);
            if (!slot) return;
            onChange({
              date: value?.date ?? "",
              startTime: slot.startTime,
              endTime: slot.endTime,
            });
          }}
        />
      </div>
    </div>
  );
}
