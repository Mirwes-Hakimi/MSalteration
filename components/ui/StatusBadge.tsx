import { ORDER_STATUS_LABELS, type OrderStatus } from "@/lib/types";
import { cn } from "@/lib/cn";

interface StatusBadgeProps {
  status: OrderStatus;
  className?: string;
}

const STATUS_CLASSES: Record<OrderStatus, string> = {
  received: "bg-cream-200 text-ink-700",
  "picked-up": "bg-teal-500/15 text-teal-600",
  "in-progress": "bg-gold-400/25 text-gold-600",
  ready: "bg-terracotta-500/15 text-terracotta-600",
  "out-for-delivery": "bg-navy-700/15 text-navy-700",
  delivered: "bg-teal-600 text-cream-50",
};

// Small pill used to show an order's current status wherever it appears
// (tracking page, confirmation screen).
export default function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
        STATUS_CLASSES[status],
        className
      )}
    >
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
