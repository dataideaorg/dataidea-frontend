"use client";

import { useState } from "react";

export function Actions({ linkedIn }: { linkedIn: string }) {
  const [copied, setCopied] = useState("");
  return (
    <div className="no-print mt-8 flex flex-wrap justify-center gap-3">
      <button className="btn btn-primary" onClick={() => window.print()}>Print or save as PDF</button>
      <a className="btn btn-outline" href={linkedIn} target="_blank" rel="noopener">Add to LinkedIn</a>
      <button
        className="btn btn-outline"
        onClick={() => navigator.clipboard.writeText(window.location.href).then(() => setCopied("Link copied"), () => setCopied("Copy the link from the address bar"))}
      >
        <span aria-live="polite">{copied || "Copy link"}</span>
      </button>
    </div>
  );
}
