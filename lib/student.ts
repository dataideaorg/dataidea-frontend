import { API } from "./site";

export type Certificate = { number: string; code: string; issued_date: string; course: string };
export type Studies = {
  enrollments: {
    id: number;
    course: string;
    learn_url: string | null;
    status: "enrolled" | "in_progress" | "completed" | "dropped";
    status_label: string;
    enrolled_date: string;
    certificate: Certificate | null;
  }[];
  other_certificates: Certificate[];
};

const call = (path: string, method = "GET") => fetch(`${API}${path}`, { method, credentials: "include" });

/** The student's page, or null when signed out. Login lives in HTTP-only cookies set by the API. */
export async function loadStudent(): Promise<{ name: string; studies: Studies } | null> {
  let status = await call("/auth/status/");
  if (status.status === 401 && (await call("/auth/token/refresh/", "POST")).ok) {
    status = await call("/auth/status/");
  }
  if (status.status === 401) return null;
  const studies = await call("/school/me/");
  if (!status.ok || !studies.ok) throw new Error("API error");
  const { user } = await status.json();
  return { name: user.name || user.email, studies: await studies.json() };
}

export async function signIn() {
  const response = await call("/auth/google/login/");
  if (!response.ok) throw new Error("API error");
  window.location.href = (await response.json()).auth_url;
}

export const signOut = () => call("/auth/logout/", "POST");

export const finishSignIn = (code: string) =>
  fetch(`${API}/auth/google/callback/`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });
