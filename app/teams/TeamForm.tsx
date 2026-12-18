"use client";

import { ContactFields, Field, FormEnd } from "@/components/Field";
import { useLead } from "@/lib/useLead";

export function TeamForm() {
  const { submit, sending, errors, result } = useLead("team");

  if (result) {
    return (
      <div role="status">
        <h2 className="text-3xl">We have your message</h2>
        <p className="mt-4">We will reply to arrange a call. Your reference is <strong className="font-mono text-white">{result.reference}</strong>.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative space-y-6">
      <Field
        label="What do you need?" name="need"
        options={[["training", "Train our staff"], ["website", "A website or web app"], ["ai", "An AI tool or dashboard"], ["other", "Something else"]]}
      />
      <Field label="Organisation" name="organisation" autoComplete="organization" error={errors.organisation} />
      <ContactFields errors={errors} />
      <Field label="What should it do, and by when?" name="message" rows={4} optional error={errors.message} />
      <FormEnd label="Send" sending={sending} error={errors.form} />
    </form>
  );
}
