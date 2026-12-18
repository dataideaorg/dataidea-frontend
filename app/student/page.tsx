import type { Metadata } from "next";
import { Student } from "./Student";

export const metadata: Metadata = { title: "Your courses", robots: { index: false } };

export default async function StudentPage({ searchParams }: { searchParams: Promise<{ auth_error?: string }> }) {
  return <div className="wrap min-h-[60vh] py-12 md:py-20"><Student signInFailed={!!(await searchParams).auth_error} /></div>;
}
