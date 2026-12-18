import type { Metadata } from "next";
import { CodeForm } from "./CodeForm";

export const metadata: Metadata = {
  title: "Check a certificate",
  description: "Check that a DATAIDEA certificate is real.",
  alternates: { canonical: "/verify" },
};

export default function VerifyPage() {
  return (
    <div className="wrap min-h-[60vh] py-12 md:py-20">
      <h1 className="text-4xl md:text-5xl">Check a certificate</h1>
      <p className="mt-4 max-w-xl">Every DATAIDEA certificate has a verification code printed on it.</p>
      <CodeForm />
    </div>
  );
}
