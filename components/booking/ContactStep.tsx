"use client";

import type { Address, ContactInfo } from "@/lib/types";
import { isZipInServiceArea } from "@/lib/service-area";

interface ContactStepProps {
  address: Address;
  contact: ContactInfo;
  onAddressChange: (value: Address) => void;
  onContactChange: (value: ContactInfo) => void;
}

// Step (d): delivery address and contact info. Validates the zip code
// against the service area and shows a friendly error if it's not covered.
export default function ContactStep({
  address,
  contact,
  onAddressChange,
  onContactChange,
}: ContactStepProps) {
  const zipTouched = address.zip.trim().length >= 5;
  const zipIsValid = !zipTouched || isZipInServiceArea(address.zip);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-navy-900">
          Pickup &amp; delivery address
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="street" className="block text-sm font-medium text-navy-900">
              Street address
            </label>
            <input
              id="street"
              type="text"
              required
              value={address.street}
              onChange={(e) =>
                onAddressChange({ ...address, street: e.target.value })
              }
              className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
            />
          </div>

          <div>
            <label htmlFor="city" className="block text-sm font-medium text-navy-900">
              City
            </label>
            <input
              id="city"
              type="text"
              required
              value={address.city}
              onChange={(e) =>
                onAddressChange({ ...address, city: e.target.value })
              }
              className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
            />
          </div>

          <div>
            <label htmlFor="state" className="block text-sm font-medium text-navy-900">
              State
            </label>
            <input
              id="state"
              type="text"
              required
              value={address.state}
              onChange={(e) =>
                onAddressChange({ ...address, state: e.target.value })
              }
              className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
            />
          </div>

          <div>
            <label htmlFor="zip" className="block text-sm font-medium text-navy-900">
              Zip code
            </label>
            <input
              id="zip"
              type="text"
              inputMode="numeric"
              required
              aria-invalid={!zipIsValid}
              aria-describedby={!zipIsValid ? "zip-error" : undefined}
              value={address.zip}
              onChange={(e) =>
                onAddressChange({ ...address, zip: e.target.value })
              }
              className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
            />
            {!zipIsValid && (
              <p id="zip-error" role="alert" className="mt-1 text-sm text-red-600">
                Sorry, we don&apos;t currently deliver to this zip code. Check
                our service area on the homepage, or contact us to be notified
                when we expand.
              </p>
            )}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-navy-900">Contact info</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="name" className="block text-sm font-medium text-navy-900">
              Full name
            </label>
            <input
              id="name"
              type="text"
              required
              value={contact.name}
              onChange={(e) =>
                onContactChange({ ...contact, name: e.target.value })
              }
              className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-navy-900">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={contact.phone}
              onChange={(e) =>
                onContactChange({ ...contact, phone: e.target.value })
              }
              className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-navy-900">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={contact.email}
              onChange={(e) =>
                onContactChange({ ...contact, email: e.target.value })
              }
              className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
