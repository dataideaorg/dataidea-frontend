"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { longDate } from "@/lib/site";
import { type Certificate, loadStudent, signIn, signOut } from "@/lib/student";

type View = { at: "loading" } | { at: "signedOut" } | { at: "error" } | { at: "ready"; student: NonNullable<Awaited<ReturnType<typeof loadStudent>>> };

export function Student({ signInFailed }: { signInFailed: boolean }) {
  const [view, setView] = useState<View>({ at: "loading" });
  const [problem, setProblem] = useState(signInFailed ? "Google did not sign you in. Try again." : "");

  useEffect(() => {
    loadStudent()
      .then((student) => setView(student ? { at: "ready", student } : { at: "signedOut" }))
      .catch(() => setView({ at: "error" }));
  }, []);

  if (view.at === "loading") return <p role="status">Loading your courses</p>;

  if (view.at === "error") {
    return (
      <>
        <h1 className="text-4xl md:text-5xl">We could not load your courses</h1>
        <p className="mt-4">Check your connection, then try again.</p>
        <button className="btn btn-primary mt-8" onClick={() => window.location.reload()}>Try again</button>
      </>
    );
  }

  if (view.at === "signedOut") {
    return (
      <div className="max-w-xl">
        <h1 className="text-4xl md:text-5xl">Student sign in</h1>
        <p className="mt-4">See your courses and certificates. Use the Google account with the email you applied with.</p>
        <button
          className="btn btn-primary mt-8"
          onClick={() => signIn().catch(() => setProblem("We could not reach Google sign in. Try again."))}
        >
          Sign in with Google
        </button>
        {problem && <p role="alert" className="mt-4 text-base text-error">{problem}</p>}
        <p className="mt-8 border-t border-line pt-6">Not a student yet? <Link href="/apply" className="link">Apply for a seat</Link></p>
      </div>
    );
  }

  const { name, studies } = view.student;
  const empty = !studies.enrollments.length && !studies.other_certificates.length;
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl md:text-5xl">{name}</h1>
        <button
          className="link bg-ground px-1 text-base"
          onClick={() => signOut().then(() => setView({ at: "signedOut" })).catch(() => setProblem("We could not sign you out. Try again."))}
        >
          Sign out
        </button>
      </div>
      {problem && <p role="alert" className="mt-4 text-base text-error">{problem}</p>}
      {empty ? (
        <div className="card mt-10 max-w-xl">
          <h3>You are not enrolled in a course yet</h3>
          <p className="mt-2">If you have paid, check that this is the email you applied with.</p>
          <Link href="/apply" className="btn btn-primary mt-6">Apply for a seat</Link>
        </div>
      ) : (
        <ul className="mt-10 border-t border-line">
          {studies.enrollments.map((e) => (
            <li key={e.id} className="grid gap-4 border-b border-line py-7 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="text-2xl">{e.course}</h2>
                <p className="text-base">{e.status_label}. Joined {longDate(e.enrolled_date)}.</p>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                {e.learn_url && <a href={e.learn_url} className="link bg-ground px-1 text-base">Study notes</a>}
                {e.certificate && <CertificateLink certificate={e.certificate} />}
              </div>
            </li>
          ))}
          {studies.other_certificates.map((c) => (
            <li key={c.code} className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-7">
              <h2 className="text-2xl">{c.course}</h2>
              <CertificateLink certificate={c} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function CertificateLink({ certificate }: { certificate: Certificate }) {
  return <Link href={`/verify/${certificate.code}`} className="btn btn-outline btn-small">Open certificate</Link>;
}
