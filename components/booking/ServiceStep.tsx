"use client";

import { SERVICES } from "@/lib/services";
import type { ServiceType } from "@/lib/types";
import { cn } from "@/lib/cn";
import ServiceIcon from "@/components/home/ServiceIcon";

interface ServiceStepProps {
  value: ServiceType | null;
  onChange: (value: ServiceType) => void;
}

// Step (a): the customer picks which kind of service they need.
export default function ServiceStep({ value, onChange }: ServiceStepProps) {
  return (
    <fieldset>
      <legend className="text-lg font-semibold text-navy-900">
        What do you need done?
      </legend>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {SERVICES.map((service) => {
          const isSelected = service.id === value;
          return (
            <label
              key={service.id}
              className={cn(
                "cursor-pointer rounded-lg border p-4 transition-colors",
                isSelected
                  ? "border-navy-900 bg-navy-900/5"
                  : "border-cream-200 hover:border-navy-700"
              )}
            >
              <input
                type="radio"
                name="serviceType"
                value={service.id}
                checked={isSelected}
                onChange={() => onChange(service.id)}
                className="sr-only"
              />
              <ServiceIcon service={service.id} />
              <p className="mt-3 font-semibold text-navy-900">{service.name}</p>
              <p className="mt-1 text-sm text-ink-700">
                {service.description}
              </p>
              <p className="mt-2 text-sm font-semibold text-gold-600">
                {service.startingPrice}
              </p>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
