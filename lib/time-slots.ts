// Fixed set of 2-hour pickup/delivery windows offered each day.
export interface TimeSlotOption {
  id: string;
  startTime: string;
  endTime: string;
}

export const TIME_SLOTS: TimeSlotOption[] = [
  { id: "9-11", startTime: "9:00 AM", endTime: "11:00 AM" },
  { id: "11-1", startTime: "11:00 AM", endTime: "1:00 PM" },
  { id: "1-3", startTime: "1:00 PM", endTime: "3:00 PM" },
  { id: "3-5", startTime: "3:00 PM", endTime: "5:00 PM" },
  { id: "5-7", startTime: "5:00 PM", endTime: "7:00 PM" },
];

/** Returns the next `count` available pickup dates, starting tomorrow, skipping Sundays. */
export function getAvailablePickupDates(count = 10): string[] {
  const dates: string[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (dates.length < count) {
    if (cursor.getDay() !== 0) {
      dates.push(cursor.toISOString().slice(0, 10));
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return dates;
}

export function formatDateLabel(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
