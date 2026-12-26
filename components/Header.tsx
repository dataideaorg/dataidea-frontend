"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "/#course", label: "The course" },
  { href: "/#price", label: "Price" },
  { href: "/#free", label: "Free lessons" },
  { href: "/teams", label: "For organisations" },
  { href: "/student", label: "Students" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b-4 border-edge bg-ground">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" onClick={close}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-base font-bold lg:flex">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="decoration-signal decoration-4 underline-offset-8 hover:text-ink hover:underline">
              {link.label}
            </Link>
          ))}
          <Link href="/apply" className="btn btn-outline btn-small">
            Apply
          </Link>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/apply" onClick={close} className="btn btn-outline btn-small">
            Apply
          </Link>
          <button
            type="button"
            className="-mr-2 p-2.5 text-ink"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
              <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" className="wrap border-t-4 border-edge py-2 lg:hidden">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={close} className="block py-3 font-bold">
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
