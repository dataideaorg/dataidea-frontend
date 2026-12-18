import type { Metadata } from "next";
import { getSite, longDate, ugx } from "@/lib/site";
import { TeamForm } from "./TeamForm";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "For organisations",
  description: "DATAIDEA trains your staff in data science, and builds websites, dashboards and AI tools.",
  alternates: { canonical: "/teams" },
};

export default async function TeamsPage() {
  const { cohort } = await getSite();
  const offers = [
    [
      "Train your staff",
      cohort?.team_price
        ? `Seats in the cohort starting ${longDate(cohort.start_date)} cost ${ugx(cohort.team_price)} per person, with an invoice.`
        : "Send staff to our live data science course. We invoice per seat.",
    ],
    ["Build a website or web app", "Custom sites and systems, the APIs behind them, and support after launch."],
    ["Build an AI tool or dashboard", "Dashboards on your own data, machine learning models, and AI tools for daily work."],
  ];

  return (
    <div className="wrap grid gap-12 py-12 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <div>
        <h1 className="text-4xl md:text-5xl">Put your organisation&rsquo;s data to work</h1>
        <p className="mt-5 max-w-xl">We train teams in data science, and build the websites and tools they need.</p>
        <div className="mt-10 border-t border-line">
          {offers.map(([title, text]) => (
            <section key={title} className="border-b border-line py-6">
              <h3>{title}</h3>
              <p className="mt-1 max-w-xl">{text}</p>
            </section>
          ))}
        </div>
      </div>
      <div className="card h-fit rounded-2xl"><TeamForm /></div>
    </div>
  );
}
