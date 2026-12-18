import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Legal
      title="Privacy"
      updated="17 December 2026"
      sections={[
        ["What we collect", [
          "When you apply or write to us: your name, phone number, email, experience, how you want to pay, and anything you write in the message.",
          "When you sign in with Google: your name, email, Google account ID and profile picture. We never see your Google password.",
          "When you study with us: your courses, their status and your certificates.",
          "When you visit: Google Analytics and Google Ads use cookies to tell us which pages people use and which adverts bring them here.",
        ]],
        ["How we use it", [
          "To answer you, arrange payment, teach you, issue your certificate and improve this website. We do not sell your details.",
        ]],
        ["Who else handles it", [
          "Google handles sign in, analytics and advertising. Brevo sends our emails. WhatsApp handles messages you send us there. Our hosting provider stores the data. We share details with public authorities only when the law requires it.",
        ]],
        ["What is public", [
          "A certificate page shows your name, course, certificate number and date to anyone who has its link or code. It does not show your email or phone number.",
        ]],
        ["How long we keep it", [
          "We keep student and certificate records so that certificates can always be checked. We keep other details for as long as we need them for the purposes above.",
        ]],
        ["Your choices", [
          "You can ask us for a copy of your details, or to correct or delete them, and you can withdraw consent. Deleting a certificate record means it can no longer be verified.",
          "Our courses are not for children under 13.",
        ]],
      ]}
    />
  );
}
