import { ORDER_STATUS_LABELS, ORDER_STATUS_SEQUENCE } from "@/lib/types";
import type { Order } from "@/lib/types";
import { cn } from "@/lib/cn";

interface StatusTimelineProps {
  order: Order;
}

// Vertical timeline showing all 6 possible statuses, with everything up to
// and including the order's current status marked as complete.
export default function StatusTimeline({ order }: StatusTimelineProps) {
  const currentIndex = ORDER_STATUS_SEQUENCE.indexOf(order.status);

  return (
    <ol className="space-y-0">
      {ORDER_STATUS_SEQUENCE.map((status, index) => {
        const isComplete = index <= currentIndex;
        const isCurrent = index === currentIndex;
        const isLast = index === ORDER_STATUS_SEQUENCE.length - 1;
        const event = order.statusHistory.find((e) => e.status === status);

        return (
          <li key={status} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                  isComplete
                    ? "bg-navy-900 text-cream-50"
                    : "bg-cream-200 text-ink-700"
                )}
              >
                {isComplete ? "✓" : index + 1}
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "w-px flex-1",
                    isComplete ? "bg-navy-900" : "bg-cream-200"
                  )}
                />
              )}
            </div>
            <div className="pb-8">
              <p
                className={cn(
                  "text-sm font-semibold",
                  isCurrent ? "text-navy-900" : isComplete ? "text-ink-900" : "text-ink-700"
                )}
              >
                {ORDER_STATUS_LABELS[status]}
              </p>
              {event && (
                <p className="text-xs text-ink-700">
                  {new Date(event.timestamp).toLocaleString("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
