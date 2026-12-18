"use client";

import { useEffect, useRef } from "react";
import { finishSignIn } from "@/lib/student";

// Google sends people here through the API, with a code that works once.
export default function AuthCallback() {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const code = new URLSearchParams(window.location.search).get("code");
    const failed = () => window.location.replace("/student?auth_error=1");
    if (!code) return failed();
    finishSignIn(code).then((response) => (response.ok ? window.location.replace("/student") : failed()), failed);
  }, []);

  return <p role="status" className="wrap min-h-[60vh] py-20">Signing you in</p>;
}
