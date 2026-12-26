"use client";

import { ContactFields, Field, FormEnd } from "@/components/Field";
import { whatsapp } from "@/lib/site";
import { useLead } from "@/lib/useLead";

type Plan = { value: string; price: string; note: string };
type Props = { open: boolean; plans: Plan[]; chosen: string };

export function ApplyForm({ open, plans, chosen }: Props) {
  const { submit, sending, errors, result } = useLead(open ? "seat" : "waitlist");

  if (result) {
    const seat = result.kind === "seat";
    return (
      <div className="card" role="status">
        <h2 className="text-3xl">{seat ? "We have your application" : "You are on the list"}</h2>
        {seat ? (
          <>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2">
              <div><dt className="text-base">Your reference</dt><dd className="font-mono text-2xl font-bold text-ink">{result.reference}</dd></div>
              <div><dt className="text-base">Your price</dt><dd className="text-xl font-bold text-ink">{result.quote}</dd></div>
            </dl>
            <div className="mt-6 border-t border-line pt-6">
              <h3>To confirm your seat</h3>
              <p className="mt-2 whitespace-pre-line">
                {result.payment_instructions || "We will send you payment details on WhatsApp. Your seat is confirmed once we receive your first payment."}
              </p>
            </div>
            <a href={whatsapp(`Hello DATAIDEA, I have applied for a seat. My reference is ${result.reference}.`)} className="btn btn-primary mt-8">
              Message us on WhatsApp
            </a>
          </>
        ) : (
          <p className="mt-4">We will write to you when the next cohort opens.</p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative space-y-6">
      <ContactFields errors={errors} />
      <Field
        label="Your experience" name="level"
        options={[["none", "I have never written code"], ["some", "I know some Python"], ["working", "I already work with data"]]}
      />
      {open && plans.length > 1 && (
        <fieldset>
          <legend className="mb-2 text-base font-semibold text-ink">How you want to pay</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {plans.map((plan) => (
              <label key={plan.value} className="flex cursor-pointer gap-3 rounded-2xl border-[3px] border-edge bg-panel p-4 has-checked:bg-signal has-checked:text-black has-checked:[--ink:#0a0b0e]">
                <input type="radio" name="plan" value={plan.value} defaultChecked={plan.value === chosen} className="mt-1.5 size-4 shrink-0 accent-black" />
                <span>
                  <span className="block font-bold text-ink">{plan.price}</span>
                  <span className="block text-base">{plan.note}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <FormEnd label={open ? "Send application" : "Join the waiting list"} sending={sending} error={errors.form} />
    </form>
  );
}
