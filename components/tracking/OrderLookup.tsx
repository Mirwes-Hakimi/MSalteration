"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import StatusTimeline from "./StatusTimeline";
import { getOrderById, getOrdersByPhone } from "@/lib/orders";
import type { Order } from "@/lib/types";

// Lets a customer look up their order by ID or phone number, then shows
// the matching order(s) with a full status timeline.
export default function OrderLookup() {
  const [query, setQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  async function handleSearch(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    setSelectedOrder(null);

    const byId = await getOrderById(trimmed);
    if (byId) {
      setResults([byId]);
      setSelectedOrder(byId);
      setHasSearched(true);
      return;
    }

    const byPhone = await getOrdersByPhone(trimmed);
    setResults(byPhone);
    setSelectedOrder(byPhone.length === 1 ? byPhone[0] : null);
    setHasSearched(true);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-3xl font-semibold text-navy-900">
        Track Your Order
      </h1>
      <p className="mt-2 text-ink-700">
        Enter your order ID or the phone number used to book.
      </p>

      <form onSubmit={handleSearch} className="mt-6 flex gap-2">
        <label htmlFor="track-query" className="sr-only">
          Order ID or phone number
        </label>
        <input
          id="track-query"
          type="text"
          placeholder="e.g. TS-8K3Q2F or (415) 555-0123"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
        />
        <Button type="submit">Track</Button>
      </form>

      {hasSearched && results.length === 0 && (
        <p className="mt-6 rounded-md bg-cream-100 p-4 text-sm text-ink-700">
          We couldn&apos;t find an order matching &ldquo;{query}&rdquo;. Double
          check your order ID or phone number and try again.
        </p>
      )}

      {hasSearched && results.length > 1 && !selectedOrder && (
        <div className="mt-6 space-y-2">
          <p className="text-sm text-ink-700">
            Found {results.length} orders for this phone number:
          </p>
          {results.map((order) => (
            <button
              key={order.id}
              type="button"
              onClick={() => setSelectedOrder(order)}
              className="flex w-full items-center justify-between rounded-md border border-cream-200 bg-cream-50 p-4 text-left hover:border-navy-700"
            >
              <div>
                <p className="text-sm font-semibold text-navy-900">
                  {order.id}
                </p>
                <p className="text-xs text-ink-700">
                  {order.garment.description}
                </p>
              </div>
              <StatusBadge status={order.status} />
            </button>
          ))}
        </div>
      )}

      {selectedOrder && (
        <Card className="mt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-ink-700">
                Order
              </p>
              <p className="font-serif text-xl font-semibold text-navy-900">
                {selectedOrder.id}
              </p>
            </div>
            <StatusBadge status={selectedOrder.status} />
          </div>
          <p className="mt-2 text-sm text-ink-700">
            {selectedOrder.garment.description}
          </p>

          <div className="mt-6">
            <StatusTimeline order={selectedOrder} />
          </div>
        </Card>
      )}
    </div>
  );
}
