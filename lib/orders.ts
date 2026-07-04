// Single point of data access for orders. Everything here reads/writes
// localStorage today, but every exported function is async and returns
// plain data, so swapping the implementation for real API/database calls
// later won't require changes anywhere that imports this module.

import type { NewOrderInput, Order, OrderStatus } from "./types";
import { ORDER_STATUS_SEQUENCE } from "./types";

const STORAGE_KEY = "tailor-shop:orders";

function readStore(): Order[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

function writeStore(orders: Order[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

/** Generates a short, human-friendly, unique order ID like "TS-8K3Q2F". */
function generateOrderId(): string {
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `TS-${timePart}${randomPart}`;
}

function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

export async function createOrder(input: NewOrderInput): Promise<Order> {
  const now = new Date().toISOString();
  const order: Order = {
    id: generateOrderId(),
    ...input,
    status: "received",
    createdAt: now,
    statusHistory: [{ status: "received", timestamp: now }],
  };

  const orders = readStore();
  orders.push(order);
  writeStore(orders);

  return order;
}

export async function getAllOrders(): Promise<Order[]> {
  return readStore();
}

export async function getOrderById(id: string): Promise<Order | undefined> {
  const normalizedId = id.trim().toUpperCase();
  return readStore().find((order) => order.id.toUpperCase() === normalizedId);
}

export async function getOrdersByPhone(phone: string): Promise<Order[]> {
  const target = normalizePhone(phone);
  if (!target) return [];
  return readStore().filter(
    (order) => normalizePhone(order.contact.phone) === target
  );
}

/** Advances an order to the next status in the sequence. Used for demo/testing. */
export async function advanceOrderStatus(
  id: string
): Promise<Order | undefined> {
  const orders = readStore();
  const order = orders.find((o) => o.id === id);
  if (!order) return undefined;

  const currentIndex = ORDER_STATUS_SEQUENCE.indexOf(order.status);
  const nextStatus = ORDER_STATUS_SEQUENCE[currentIndex + 1] as
    | OrderStatus
    | undefined;
  if (!nextStatus) return order;

  const now = new Date().toISOString();
  order.status = nextStatus;
  order.statusHistory.push({ status: nextStatus, timestamp: now });
  writeStore(orders);

  return order;
}
