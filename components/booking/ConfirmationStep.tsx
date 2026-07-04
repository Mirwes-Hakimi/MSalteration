"use client";

import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import { SERVICES } from "@/lib/services";
import { formatDateLabel } from "@/lib/time-slots";
import type { NewOrderInput, Order } from "@/lib/types";

interface ConfirmationStepProps {
  draft: NewOrderInput;
  order: Order | null;
  isSubmitting: boolean;
  onConfirm: () => void;
  onBookAnother: () => void;
}

// Step (e): order summary for review, then the post-submission confirmation
// screen once the order has been created and given a unique ID.
export default function ConfirmationStep({
  draft,
  order,
  isSubmitting,
  onConfirm,
  onBookAnother,
}: ConfirmationStepProps) {
  if (order) {
    return (
      <div className="space-y-6 text-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gold-600">
            Booking Confirmed
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-navy-900">
            Order {order.id}
          </h2>
          <div className="mt-3 flex justify-center">
            <StatusBadge status={order.status} />
          </div>
        </div>
        <p className="mx-auto max-w-md text-sm text-ink-700">
          We&apos;ll see you on {formatDateLabel(order.pickup.date)} between{" "}
          {order.pickup.startTime} and {order.pickup.endTime}. Payment is
          collected on delivery, cash or card, so there&apos;s nothing to pay
          right now.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/track">Track This Order</Button>
          <Button variant="outline" onClick={onBookAnother}>
            Book Another Item
          </Button>
        </div>
      </div>
    );
  }

  const serviceName =
    SERVICES.find((s) => s.id === draft.serviceType)?.name ?? draft.serviceType;

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-navy-900">
        Review your order
      </h2>

      <dl className="divide-y divide-cream-200 rounded-lg border border-cream-200">
        <SummaryRow label="Service" value={serviceName} />
        <SummaryRow label="Garment" value={draft.garment.description} />
        {draft.garment.notes && (
          <SummaryRow label="Notes" value={draft.garment.notes} />
        )}
        <SummaryRow
          label="Pickup"
          value={`${formatDateLabel(draft.pickup.date)}, ${draft.pickup.startTime}–${draft.pickup.endTime}`}
        />
        <SummaryRow
          label="Address"
          value={`${draft.address.street}, ${draft.address.city}, ${draft.address.state} ${draft.address.zip}`}
        />
        <SummaryRow label="Contact" value={`${draft.contact.name} · ${draft.contact.phone}`} />
      </dl>

      <p className="rounded-md bg-cream-100 p-3 text-sm text-ink-700">
        <strong className="text-navy-900">Pay on delivery.</strong> No
        payment is required now, you&apos;ll pay by cash or card when your
        finished garment is delivered.
      </p>

      <Button size="lg" fullWidth onClick={onConfirm} disabled={isSubmitting}>
        {isSubmitting ? "Confirming..." : "Confirm Booking"}
      </Button>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 p-3 sm:flex-row sm:justify-between">
      <dt className="text-sm font-medium text-ink-700">{label}</dt>
      <dd className="text-sm font-semibold text-navy-900 sm:text-right">
        {value}
      </dd>
    </div>
  );
}
