import { CONTACT } from "@/lib/site";

export function Legal({ title, updated, sections }: { title: string; updated: string; sections: [string, string[]][] }) {
  return (
    <div className="wrap max-w-3xl py-12 md:py-20">
      <h1 className="text-4xl md:text-5xl">{title}</h1>
      <p className="mt-3 text-base">Last updated {updated}</p>
      {sections.map(([heading, paragraphs]) => (
        <section key={heading} className="mt-10">
          <h2 className="text-2xl">{heading}</h2>
          {paragraphs.map((text) => <p key={text} className="mt-3">{text}</p>)}
        </section>
      ))}
      <section className="mt-10">
        <h2 className="text-2xl">Contact</h2>
        <p className="mt-3">Write to <a className="link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
      </section>
    </div>
  );
}
