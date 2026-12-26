import type { Metadata } from "next";
import Link from "next/link";
import { getSite, longDate, pricing, ugx, whatsapp } from "@/lib/site";
import { ApplyForm } from "./ApplyForm";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply for a seat in the next DATAIDEA data science cohort.",
  alternates: { canonical: "/apply" },
};

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { cohort } = await getSite();
  const { plan } = await searchParams;
  const price = cohort && pricing(cohort);
  const facts = cohort && price && [
    ["Starts", longDate(cohort.start_date)],
    ["Ends", longDate(cohort.end_date)],
    ["Seats", String(cohort.seats)],
    ["Where", "Online"],
    ["Pay in full", ugx(price.now)],
    ...(price.monthly ? [["Or pay monthly", `${ugx(price.monthly.price)} x ${price.monthly.months}`]] : []),
  ];
  const plans = price
    ? [
        { value: "full", price: ugx(price.now), note: price.saving ? `In full. Save ${ugx(price.saving)}` : "In full" },
        ...(price.monthly
          ? [{ value: "monthly", price: `${ugx(price.monthly.price)} a month`, note: `For ${price.monthly.months} months` }]
          : []),
      ]
    : [];

  return (
    <div className="wrap grid gap-12 py-12 md:py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
      <div>
        <h1 className="text-4xl md:text-5xl">{cohort ? "Apply for a seat" : "Join the waiting list"}</h1>
        <p className="mt-4 mb-10">
          {cohort ? "Applying is free. You confirm the seat by paying afterwards." : "The next cohort has no date yet. Leave your details and we will write to you first."}
        </p>
        <ApplyForm open={!!cohort} plans={plans} chosen={plan === "monthly" && price?.monthly ? "monthly" : "full"} />
        <p className="mt-6 text-base">
          We use these details only to answer you. <Link href="/privacy" className="link">Privacy</Link>
        </p>
      </div>
      <aside className="card h-fit">
        {facts && (
          <>
            <h2 className="text-2xl">{cohort.name}</h2>
            <dl className="mt-5 border-t border-line">
              {facts.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 border-b border-line py-3">
                  <dt>{term}</dt><dd className="text-right font-semibold whitespace-nowrap text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            {price.early && <p className="mt-4 text-base">The full payment price ends on {longDate(price.early.until)}. After that it is {ugx(cohort.price)}.</p>}
          </>
        )}
        <p className="mt-6">
          Rather talk first? <a className="link" href={whatsapp("Hello DATAIDEA, I have a question about the data science course.")}>Message us on WhatsApp</a>
        </p>
      </aside>
    </div>
  );
}
