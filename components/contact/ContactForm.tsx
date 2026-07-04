"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const EMPTY_FORM: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

// Simple contact form with client-side validation and a confirmation
// state. No backend is wired up yet, this only validates and acknowledges.
export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    setForm(EMPTY_FORM);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-lg border border-cream-200 bg-cream-100 p-6 text-center"
      >
        <p className="font-semibold text-navy-900">Message sent</p>
        <p className="mt-2 text-sm text-ink-700">
          Thanks for reaching out. We&apos;ll get back to you within one
          business day.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-medium text-navy-900 underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-navy-900">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-navy-900">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-navy-900">
            Phone{" "}
            <span className="font-normal text-ink-700">(optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-navy-900">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1 w-full rounded-md border border-cream-200 bg-cream-50 px-3 py-2 text-sm focus:border-navy-700"
        />
      </div>

      <Button type="submit" fullWidth>
        Send Message
      </Button>
    </form>
  );
}
