"use client";

import { useState } from "react";
import { API } from "./site";

export type LeadResult = {
  reference: string;
  kind: "seat" | "waitlist" | "team";
  quote: string;
  payment_instructions: string;
};

/** Sends a form to the API. The success screen appears only once the lead is really saved. */
export function useLead(kind: LeadResult["kind"]) {
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<LeadResult | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setErrors({});
    try {
      const response = await fetch(`${API}/school/leads/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), kind }),
      });
      if (response.status === 201) {
        setResult(await response.json());
        window.scrollTo({ top: 0 });
        (window as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead", { kind });
      } else if (response.status === 400) {
        const body: Record<string, string[]> = await response.json();
        setErrors(Object.fromEntries(Object.entries(body).map(([field, messages]) => [field, String(messages)])));
        const first = Object.keys(body).map((name) => form.elements.namedItem(name)).find((el) => el instanceof HTMLElement);
        first?.focus();
      } else if (response.status === 429) {
        setErrors({ form: "Too many tries from this connection. Wait an hour, or message us on WhatsApp." });
      } else {
        throw new Error(String(response.status));
      }
    } catch {
      setErrors({ form: "We could not save this. Check your connection and try again, or message us on WhatsApp." });
    } finally {
      setSending(false);
    }
  }

  return { submit, sending, errors, result };
}
