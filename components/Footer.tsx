import Link from "next/link";
import { CONTACT } from "@/lib/site";
import { Logo } from "./Logo";

const GROUPS = [
  {
    title: "Learn",
    links: [
      ["Apply for the course", "/apply"],
      ["Data science lessons", "https://science.dataidea.org"],
      ["Web development lessons", "https://web.dataidea.org"],
      ["Open datasets", "https://datasets.dataidea.org"],
      ["Blog", "https://blog.dataidea.org"],
    ],
  },
  {
    title: "Follow",
    links: [
      ["WhatsApp community", CONTACT.community],
      ["Newsletter", CONTACT.newsletter],
      ["YouTube", "https://youtube.com/@dataideaorg"],
      ["LinkedIn", "https://linkedin.com/company/dataideaorg"],
      ["Instagram", "https://instagram.com/dataideaorg"],
      ["X", "https://twitter.com/dataideaorg"],
    ],
  },
  {
    title: "DATAIDEA",
    links: [
      ["For organisations", "/teams"],
      ["Check a certificate", "/verify"],
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="no-print black dots border-t-4 border-edge py-14 [--dot:#2b2920] text-base">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo className="text-3xl" />
          <p className="mt-5 max-w-xs">Hands-on data science education and AI tools, from Kampala.</p>
          <p className="mt-5">
            <a className="link" href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
            <br />
            <a className="link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
        </div>
        {GROUPS.map((group) => (
          <div key={group.title}>
            <p className="mb-2 font-bold text-ink">{group.title}</p>
            <ul>
              {group.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="inline-block py-1.5 hover:text-ink hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
