"use server";

import { Resend } from "resend";
import { formatDateLabel } from "./time-slots";
import { SERVICES } from "./services";
import type { Order } from "./types";

const BUSINESS_EMAIL = "hasib.skandary@gmail.com";
const BUSINESS_NAME = "MS Alteration";
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? "MS Alteration <onboarding@resend.dev>";

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

/**
 * Emails the business a new-booking notification and the customer a pickup
 * confirmation. Silently no-ops (with a console warning) if RESEND_API_KEY
 * isn't configured, so a missing key never blocks the booking flow itself.
 */
export async function sendBookingEmails(order: Order): Promise<void> {
  const resend = getResendClient();
  if (!resend) {
    console.warn(
      "RESEND_API_KEY is not set; skipping booking confirmation emails."
    );
    return;
  }

  const serviceName =
    SERVICES.find((s) => s.id === order.serviceType)?.name ??
    order.serviceType;
  const pickupWindow = `${formatDateLabel(order.pickup.date)}, ${order.pickup.startTime}–${order.pickup.endTime}`;
  const addressLine = `${order.address.street}, ${order.address.city}, ${order.address.state} ${order.address.zip}`;

  const results = await Promise.allSettled([
    resend.emails.send({
      from: FROM_EMAIL,
      to: BUSINESS_EMAIL,
      subject: `New booking ${order.id} — ${order.contact.name}`,
      text: [
        "New pickup booking received.",
        "",
        `Order: ${order.id}`,
        `Service: ${serviceName}`,
        `Garment: ${order.garment.description}`,
        order.garment.notes ? `Notes: ${order.garment.notes}` : null,
        `Pickup: ${pickupWindow}`,
        `Address: ${addressLine}`,
        `Customer: ${order.contact.name}`,
        `Phone: ${order.contact.phone}`,
        `Email: ${order.contact.email}`,
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
    }),
    resend.emails.send({
      from: FROM_EMAIL,
      to: order.contact.email,
      subject: `Your pickup is confirmed — ${pickupWindow}`,
      text: [
        `Hi ${order.contact.name},`,
        "",
        `Thanks for booking with ${BUSINESS_NAME}! We'll pick up your ${serviceName.toLowerCase()} on ${pickupWindow} at:`,
        addressLine,
        "",
        `Your order number is ${order.id}. Payment is collected on delivery, by cash or card.`,
        "",
        `Questions? Reply to this email or call (214) 604-1745.`,
      ].join("\n"),
    }),
  ]);

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Failed to send booking email:", result.reason);
    }
  }
}
