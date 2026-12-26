import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { API, CONTACT, longDate, SITE } from "@/lib/site";
import { Actions } from "./Actions";

type Certificate = {
  certificate_number: string;
  student_name: string;
  course_title: string;
  issued_date: string;
  verification_code: string;
  course: { description: string; duration: string; skills: string[] };
};

/** The certificate, null if there is none, or "unavailable" if we could not ask. */
async function find(code: string): Promise<Certificate | null | "unavailable"> {
  if (!/^[0-9a-f-]{36}$/i.test(code)) return null;
  try {
    const response = await fetch(`${API}/school/verify/${code}/`, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (response.ok) return (await response.json()).certificate;
    return response.status === 404 ? null : "unavailable";
  } catch {
    return "unavailable";
  }
}

type Props = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find((await params).code);
  const robots = { index: false };
  if (!found || found === "unavailable") return { title: "Certificate check", robots };
  return {
    title: `${found.student_name}, ${found.course_title}`,
    description: `Verified DATAIDEA certificate ${found.certificate_number}.`,
    robots,
  };
}

export default async function CertificatePage({ params }: Props) {
  const found = await find((await params).code);

  if (!found || found === "unavailable") {
    return (
      <div className="wrap min-h-[60vh] py-12 md:py-20">
        <h1 className="text-4xl md:text-5xl">{found ? "We could not check this right now" : "No certificate has this code"}</h1>
        <p className="mt-4 max-w-xl">
          {found
            ? "This says nothing about the certificate. Our records did not answer, so try again in a minute."
            : "Check that the whole code was copied. If it was, DATAIDEA did not issue this certificate."}
        </p>
        <p className="mt-6">
          <Link href="/verify" className="link">Check another code</Link> or <a className="link" href={`mailto:${CONTACT.email}`}>write to us</a>.
        </p>
      </div>
    );
  }

  const issued = new Date(found.issued_date);
  const linkedIn = `https://www.linkedin.com/profile/add?${new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: found.course_title,
    organizationName: "DATAIDEA",
    issueYear: String(issued.getFullYear()),
    issueMonth: String(issued.getMonth() + 1),
    certId: found.certificate_number,
    certUrl: `${SITE}/verify/${found.verification_code}`,
  })}`;

  return (
    <div className="wrap max-w-4xl py-10 md:py-16 print:p-0">
      <p className="no-print mb-6 flex items-center justify-center gap-2 font-semibold text-ink">
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5-6.5" /></svg>
        Valid and verified
      </p>
      <article className="certificate rounded-3xl border-4 border-edge bg-panel print:border-2 px-6 py-12 text-center md:px-16">
        <Logo className="text-4xl" />
        <p className="mt-8">This certifies that</p>
        <h1 className="mt-1 text-4xl md:text-5xl">{found.student_name}</h1>
        <p className="mt-6">completed</p>
        <p className="mt-1 font-serif text-2xl text-ink md:text-3xl">{found.course_title}</p>
        <dl className="mt-10 grid gap-6 border-t border-line pt-8 text-base sm:grid-cols-2">
          <div><dt>Issued</dt><dd className="font-semibold text-ink">{longDate(found.issued_date)}</dd></div>
          <div><dt>Certificate number</dt><dd className="font-mono font-semibold text-ink">{found.certificate_number}</dd></div>
          <div className="sm:col-span-2"><dt>Verify at dataidea.org/verify</dt><dd className="font-mono text-sm break-all">{found.verification_code}</dd></div>
        </dl>
      </article>
      <Actions linkedIn={linkedIn} />
      <section className="no-print mt-14 border-t border-line pt-8">
        <h2 className="text-2xl">What the course covers</h2>
        <p className="mt-3">{found.course.description}</p>
        <p className="mt-3 text-base">{[found.course.duration, ...found.course.skills].join(", ")}</p>
        <p className="mt-6"><Link href="/" className="link">See the next cohort</Link></p>
      </section>
    </div>
  );
}
