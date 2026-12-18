"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const CODE = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

export function CodeForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  return (
    <form
      className="mt-8 max-w-xl space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        const code = String(new FormData(event.currentTarget).get("code")).match(CODE)?.[0];
        if (code) router.push(`/verify/${code.toLowerCase()}`);
        else setError("That is not a full verification code. Copy all of it, or paste the whole link.");
      }}
    >
      <label className="field">
        <span>Verification code or link</span>
        <input name="code" required autoComplete="off" spellCheck={false} aria-invalid={!!error} />
        {error && <p role="alert" className="mt-2 text-base text-error">{error}</p>}
      </label>
      <button className="btn btn-primary">Check certificate</button>
    </form>
  );
}
