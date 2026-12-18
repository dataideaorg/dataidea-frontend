export const API = process.env.NEXT_PUBLIC_BACKEND_URL ?? "https://api.dataidea.org";
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dataidea.org";

export const CONTACT = {
  email: "dataideaorg@gmail.com",
  phone: "+256 701 520 768",
  tel: "+256701520768",
  community: "https://chat.whatsapp.com/GuCZRyJICgO3Y7MPvDQKhi?mode=wwt",
  newsletter: "https://subscribe-forms.beehiiv.com/1183471d-1aea-40d3-aa5e-81264543bdac",
};

export const whatsapp = (text: string) =>
  `https://wa.me/${CONTACT.tel.slice(1)}?text=${encodeURIComponent(text)}`;

export type Cohort = {
  name: string;
  start_date: string;
  end_date: string;
  seats: number;
  price: number;
  early_bird_price: number | null;
  early_bird_until: string | null;
  monthly_price: number | null;
  months: number;
  team_price: number | null;
  instructor_name: string;
  instructor_bio: string;
};

export type Site = {
  cohort: Cohort | null;
  testimonials: { quote: string; name: string; role: string }[];
};

// Dates, prices and testimonials are edited in Django admin. This copy is used
// only when the API cannot be reached, so the page still sells.
const FALLBACK: Cohort = {
  name: "Programming for Data Science",
  start_date: "2027-01-12",
  end_date: "2027-04-05",
  seats: 25,
  price: 900_000,
  early_bird_price: 750_000,
  early_bird_until: "2026-12-15",
  monthly_price: 350_000,
  months: 3,
  team_price: 990_000,
  instructor_name: "",
  instructor_bio: "",
};

/** Today in Kampala as YYYY-MM-DD, which compares correctly with API dates. */
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Kampala" });

export async function getSite(): Promise<Site> {
  try {
    const response = await fetch(`${API}/school/site/`, {
      // Admin changes show at once in development, within 5 minutes in production.
      next: { revalidate: process.env.NODE_ENV === "development" ? 0 : 300 },
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) return await response.json();
  } catch {
    // Fall through to the copy above.
  }
  return { cohort: FALLBACK.start_date >= today() ? FALLBACK : null, testimonials: [] };
}

/** Same rule as Cohort.price_today in the backend, which decides the price that is saved. */
export function pricing(cohort: Cohort) {
  const early =
    cohort.early_bird_price && cohort.early_bird_until && today() <= cohort.early_bird_until
      ? { price: cohort.early_bird_price, until: cohort.early_bird_until }
      : null;
  const now = early?.price ?? cohort.price;
  const monthly = cohort.monthly_price
    ? { price: cohort.monthly_price, months: cohort.months, total: cohort.monthly_price * cohort.months }
    : null;
  return { now, early, monthly, saving: monthly ? Math.max(0, monthly.total - now) : 0 };
}

export const ugx = (amount: number) => `UGX ${amount.toLocaleString("en-US")}`;

export const longDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Kampala",
  });
