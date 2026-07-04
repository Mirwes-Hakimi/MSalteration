// Shared domain types for the booking, tracking, and services features.

export type ServiceType = "alterations" | "hemming" | "repairs";

export interface ServiceOption {
  id: ServiceType;
  name: string;
  description: string;
  startingPrice: string;
}

export type OrderStatus =
  | "received"
  | "picked-up"
  | "in-progress"
  | "ready"
  | "out-for-delivery"
  | "delivered";

// Order in the sequence each order is expected to move through.
export const ORDER_STATUS_SEQUENCE: OrderStatus[] = [
  "received",
  "picked-up",
  "in-progress",
  "ready",
  "out-for-delivery",
  "delivered",
];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  received: "Received",
  "picked-up": "Picked Up",
  "in-progress": "In Progress",
  ready: "Ready",
  "out-for-delivery": "Out for Delivery",
  delivered: "Delivered",
};

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface ContactInfo {
  name: string;
  phone: string;
  email: string;
}

export interface GarmentDetails {
  description: string;
  notes?: string;
  /** Optional base64 data URL of a photo the customer uploaded. */
  photoDataUrl?: string;
}

export interface PickupSlot {
  /** ISO date string, e.g. "2026-07-10" */
  date: string;
  /** e.g. "9:00 AM" */
  startTime: string;
  /** e.g. "11:00 AM" */
  endTime: string;
}

export interface StatusEvent {
  status: OrderStatus;
  timestamp: string;
}

export interface Order {
  id: string;
  serviceType: ServiceType;
  garment: GarmentDetails;
  pickup: PickupSlot;
  address: Address;
  contact: ContactInfo;
  status: OrderStatus;
  createdAt: string;
  statusHistory: StatusEvent[];
}

/** Data required to create a new order; id/status/timestamps are generated. */
export type NewOrderInput = {
  serviceType: ServiceType;
  garment: GarmentDetails;
  pickup: PickupSlot;
  address: Address;
  contact: ContactInfo;
};
