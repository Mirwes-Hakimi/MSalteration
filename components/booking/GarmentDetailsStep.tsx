"use client";

import { useRef } from "react";
import Image from "next/image";
import type { GarmentDetails } from "@/lib/types";

interface GarmentDetailsStepProps {
  value: GarmentDetails;
  onChange: (value: GarmentDetails) => void;
}

const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5MB

// Step (b): what the garment is, any notes, and an optional reference photo.
export default function GarmentDetailsStep({
  value,
  onChange,
}: GarmentDetailsStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handlePhotoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_PHOTO_BYTES) {
      window.alert("Please choose a photo under 5MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      onChange({ ...value, photoDataUrl: reader.result as string });
    };
    reader.readAsDataURL(file);
  }

  function removePhoto() {
    onChange({ ...value, photoDataUrl: undefined });
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-navy-900">
        Tell us about your garment
      </h2>

      <div>
        <label
          htmlFor="garment-description"
          className="block text-sm font-medium text-navy-900"
        >
          Garment description
        </label>
        <input
          id="garment-description"
          type="text"
          required
          placeholder="e.g. Navy wool suit jacket"
          value={value.description}
          onChange={(e) => onChange({ ...value, description: e.target.value })}
          className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
        />
      </div>

      <div>
        <label
          htmlFor="garment-notes"
          className="block text-sm font-medium text-navy-900"
        >
          Notes for your tailor{" "}
          <span className="font-normal text-ink-700">(optional)</span>
        </label>
        <textarea
          id="garment-notes"
          rows={3}
          placeholder="e.g. Take in the waist by 1 inch, hem to match these shoes"
          value={value.notes ?? ""}
          onChange={(e) => onChange({ ...value, notes: e.target.value })}
          className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
        />
      </div>

      <div>
        <span className="block text-sm font-medium text-navy-900">
          Photo <span className="font-normal text-ink-700">(optional)</span>
        </span>
        <p className="text-xs text-ink-700">
          A photo helps our tailors prepare before pickup.
        </p>

        {value.photoDataUrl ? (
          <div className="mt-2 flex items-center gap-3">
            <Image
              src={value.photoDataUrl}
              alt="Uploaded garment reference"
              width={80}
              height={80}
              unoptimized
              className="h-20 w-20 rounded-md border border-cream-200 object-cover"
            />
            <button
              type="button"
              onClick={removePhoto}
              className="text-sm font-medium text-navy-900 underline"
            >
              Remove photo
            </button>
          </div>
        ) : (
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="mt-2 block w-full text-sm text-ink-700 file:mr-3 file:rounded-md file:border-0 file:bg-navy-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-cream-50"
          />
        )}
      </div>
    </div>
  );
}
