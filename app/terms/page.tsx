import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <Legal
      title="Terms"
      updated="17 December 2026"
      sections={[
        ["Using DATAIDEA", [
          "By using this website or joining a course, you accept these terms. If you do not accept them, please do not use our services.",
          "Give us correct details, keep your account to yourself, and tell us if someone else uses it.",
        ]],
        ["Seats and payment", [
          "Applying does not reserve a seat. Your seat is confirmed once we receive your payment, or your first month if you pay monthly.",
          "Prices can change, but not for someone who is already enrolled. Any refund policy is stated for each course.",
        ]],
        ["Course materials", [
          "Text, graphics, videos and software from DATAIDEA belong to DATAIDEA or the people who supplied them. Do not copy, sell or share paid course materials without permission.",
        ]],
        ["Conduct", [
          "Do not break the law, harass others, upload harmful code, or try to get into systems you have no right to use. We can suspend the account of someone who does.",
        ]],
        ["Certificates", [
          "We issue a certificate when you meet the course requirements. It shows completion. It is not an accredited academic qualification. We can revoke one that was obtained by fraud.",
        ]],
        ["Our responsibility", [
          "We provide our services as they are, and cannot promise that they will never be interrupted or contain an error. DATAIDEA is not liable for indirect or consequential loss from using them.",
          "We can change our services or these terms. Continuing to use the services after a change means you accept it.",
        ]],
        ["Law", ["The laws of Uganda govern these terms."]],
      ]}
    />
  );
}
