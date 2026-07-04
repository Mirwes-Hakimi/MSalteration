"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StepIndicator from "./StepIndicator";
import ServiceStep from "./ServiceStep";
import GarmentDetailsStep from "./GarmentDetailsStep";
import ScheduleStep from "./ScheduleStep";
import ContactStep from "./ContactStep";
import ConfirmationStep from "./ConfirmationStep";
import { createOrder } from "@/lib/orders";
import { sendBookingEmails } from "@/lib/booking-emails";
import { isZipInServiceArea } from "@/lib/service-area";
import type {
  Address,
  ContactInfo,
  GarmentDetails,
  Order,
  PickupSlot,
  ServiceType,
} from "@/lib/types";

const EMPTY_GARMENT: GarmentDetails = { description: "", notes: "" };
const EMPTY_ADDRESS: Address = { street: "", city: "", state: "", zip: "" };
const EMPTY_CONTACT: ContactInfo = { name: "", phone: "", email: "" };

// Owns all state for the 5-step booking flow and decides when the customer
// is allowed to move forward. Each step is a focused, presentational component.
export default function BookingFlow() {
  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState<ServiceType | null>(null);
  const [garment, setGarment] = useState<GarmentDetails>(EMPTY_GARMENT);
  const [pickup, setPickup] = useState<PickupSlot | null>(null);
  const [address, setAddress] = useState<Address>(EMPTY_ADDRESS);
  const [contact, setContact] = useState<ContactInfo>(EMPTY_CONTACT);
  const [order, setOrder] = useState<Order | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canProceed = getCanProceed();

  function getCanProceed(): boolean {
    switch (step) {
      case 1:
        return serviceType !== null;
      case 2:
        return garment.description.trim().length > 0;
      case 3:
        return Boolean(pickup?.date && pickup.startTime && pickup.endTime);
      case 4:
        return (
          address.street.trim().length > 0 &&
          address.city.trim().length > 0 &&
          address.state.trim().length > 0 &&
          isZipInServiceArea(address.zip) &&
          contact.name.trim().length > 0 &&
          contact.phone.trim().length > 0 &&
          contact.email.trim().length > 0
        );
      default:
        return true;
    }
  }

  async function handleConfirm() {
    if (!serviceType || !pickup) return;

    setIsSubmitting(true);
    const created = await createOrder({
      serviceType,
      garment,
      pickup,
      address,
      contact,
    });
    setOrder(created);
    setIsSubmitting(false);

    // Fire-and-forget: the booking is already saved, so an email hiccup
    // shouldn't block the confirmation screen from showing.
    sendBookingEmails(created).catch((error) => {
      console.error("Failed to send booking emails", error);
    });
  }

  function handleBookAnother() {
    setStep(1);
    setServiceType(null);
    setGarment(EMPTY_GARMENT);
    setPickup(null);
    setAddress(EMPTY_ADDRESS);
    setContact(EMPTY_CONTACT);
    setOrder(null);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-3xl font-semibold text-navy-900">
        Schedule a Pickup
      </h1>
      <p className="mt-2 text-ink-700">
        Five quick steps and we&apos;ll be at your door.
      </p>

      <div className="mt-8">
        <StepIndicator currentStep={step} />
      </div>

      <Card className="mt-8">
        {step === 1 && (
          <ServiceStep value={serviceType} onChange={setServiceType} />
        )}
        {step === 2 && (
          <GarmentDetailsStep value={garment} onChange={setGarment} />
        )}
        {step === 3 && <ScheduleStep value={pickup} onChange={setPickup} />}
        {step === 4 && (
          <ContactStep
            address={address}
            contact={contact}
            onAddressChange={setAddress}
            onContactChange={setContact}
          />
        )}
        {step === 5 && serviceType && pickup && (
          <ConfirmationStep
            draft={{ serviceType, garment, pickup, address, contact }}
            order={order}
            isSubmitting={isSubmitting}
            onConfirm={handleConfirm}
            onBookAnother={handleBookAnother}
          />
        )}

        {step < 5 && (
          <div className="mt-8 flex justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
            >
              Back
            </Button>
            <Button
              type="button"
              onClick={() => setStep((s) => Math.min(5, s + 1))}
              disabled={!canProceed}
            >
              Next
            </Button>
          </div>
        )}
        {step === 5 && !order && (
          <div className="mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
            >
              Back
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
