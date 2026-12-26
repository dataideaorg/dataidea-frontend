import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Puzzle } from "@/components/Puzzle";
import { getSite, longDate, pricing, ugx, whatsapp } from "@/lib/site";

export const revalidate = 300;

const WEEKS = [
  {
    from: 1, to: 3, title: "Python",
    text: "Variables, lists, loops and functions, then reading and writing files. You start from the first line of code.",
    free: "https://science.dataidea.org/Python/11_python_tutorial/",
  },
  {
    from: 4, to: 4, title: "Git and GitHub",
    text: "Save every version of your work and publish it where an employer can read it.",
    free: "https://science.dataidea.org/Git/01_introduction/",
  },
  {
    from: 5, to: 7, title: "Data analysis and charts",
    text: "Clean messy data with Pandas, then draw what you found with Matplotlib.",
    free: "https://science.dataidea.org/Data%20Collection%20and%20Visulization/31_matplotlib_refined/",
  },
  {
    from: 8, to: 10, title: "Building projects with AI",
    text: "Use AI tools to plan, write and fix code. Learn to check their work, so the result is still yours.",
    free: null,
  },
  {
    from: 11, to: 12, title: "Machine learning and your capstone",
    text: "Train and test a first model with scikit-learn, then finish your own project with feedback.",
    free: "https://science.dataidea.org/Machine%20Learning/41_overview_of_machine_learning/",
  },
];

const ALUMNI = [
  ["Centre for Policy Analysis", "centre_for_policy_analysis.webp"],
  ["East African Statistics Institute", "east_african_statistics_institute.jpg"],
  ["Raising the Village", "raising_the_village.png"],
  ["Twaweza", "twaweza.png"],
  ["Watu", "watu.png"],
];

const FREE = [
  ["Data science lessons", "The full course notes, from Python to deep learning.", "https://science.dataidea.org"],
  ["Web development lessons", "HTML, CSS, JavaScript and Django.", "https://web.dataidea.org"],
  ["Open datasets", "Data to practise on.", "https://datasets.dataidea.org"],
  ["YouTube", "Lessons to watch.", "https://youtube.com/@dataideaorg"],
];

export default async function Home() {
  const { cohort, testimonials } = await getSite();
  const price = cohort && pricing(cohort);
  const ask = whatsapp("Hello DATAIDEA, I have a question about the data science course.");
  const apply = cohort ? "Apply for a seat" : "Join the waiting list";

  const questions = [
    ["Do I need to know how to code?", "No. Week 1 starts with your first line of Python."],
    ["Where do classes happen?", "Online. Sessions are live, so you can join from anywhere with an internet connection."],
    ...(price?.monthly
      ? [["How does paying monthly work?", `You pay ${ugx(price.monthly.price)} before the start, then the same again each month, ${price.monthly.months} payments in all. The total is ${ugx(price.monthly.total)}.`]]
      : []),
    ["What happens after I apply?", "You get a reference number straight away, then we contact you about payment. Your seat is confirmed once we receive your first payment."],
    ["Is the certificate accredited?", "No. It shows that you completed the course, and anyone can check on this website that it is real. It is not an academic qualification."],
  ];

  return (
    <>
      <section className="slant">
        <div className="khaki dots">
          <div className="wrap grid items-center gap-14 py-12 md:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div>
              <p className="pill relative z-10 ml-5 bg-ground">{cohort ? `Next cohort starts ${longDate(cohort.start_date)}` : "Next cohort dates coming soon"}</p>
              <div className="bubble -mt-4 bg-ground pt-9 md:pt-11">
                <h1 className="text-[2.1rem] min-[390px]:text-[2.35rem] sm:text-6xl lg:text-5xl xl:text-6xl">
                  Programming for <em className="whitespace-nowrap">data science</em>
                </h1>
                <p className="mt-5 max-w-xl md:text-xl">
                  Go from your first line of Python to a finished data project in 12 weeks, in live online classes with feedback on your work.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/apply" className="btn btn-primary">{apply}</Link>
                <a href={ask} className="btn btn-outline">Ask on WhatsApp</a>
              </div>
              {cohort && price && (
                <p className="mt-7 w-fit bg-signal text-base">
                  <strong>{ugx(price.now)}</strong> in full
                  {price.monthly && <>, or <strong>{ugx(price.monthly.price)}</strong> a month for {price.monthly.months} months</>}. {cohort.seats} seats.
                </p>
              )}
            </div>
            <Puzzle />
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          <p className="max-w-64 text-base">
            <strong className="text-ink">500+ learners trained.</strong> Our alumni have worked with:
          </p>
          <ul className="flex flex-wrap gap-3">
            {ALUMNI.map(([name, file]) => (
              <li key={file} className="relative h-16 w-28 overflow-hidden rounded-xl border-[3px] border-edge bg-white">
                <Image src={`/alumni/${file}`} alt={name} fill sizes="112px" className="object-contain p-2 grayscale" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="course" className="band pt-8 md:pt-12">
        <div className="wrap">
          <h2 className="title max-w-3xl">What you do <em>each week</em></h2>
          <ol className="mt-12 grid gap-x-5 gap-y-9 md:grid-cols-6">
            {WEEKS.map((part, i) => {
              const last = i === WEEKS.length - 1;
              return (
                <li key={part.title} className={`tile relative flex flex-col pt-9 md:pt-10 ${i < 3 ? "md:col-span-3 lg:col-span-2" : "md:col-span-3"} ${last ? "khaki dots dots-corner md:col-span-6 lg:col-span-3" : ""}`}>
                  <p className={`pill absolute -top-5 left-4 ${last ? "bg-ground" : ""}`}>{part.from === part.to ? `Week ${part.from}` : `Weeks ${part.from} to ${part.to}`}</p>
                  <h3 className="text-2xl font-black tracking-tight">{part.title}</h3>
                  <p className="mt-2 mb-5">{part.text}</p>
                  {part.free && <p className="mb-5"><a href={part.free} className="link text-base">Read the free notes</a></p>}
                  <div className="mt-auto grid grid-cols-12 gap-1" aria-hidden>
                    {Array.from({ length: 12 }, (_, w) => (
                      <span key={w} className={`h-3 border-2 border-edge ${w + 1 >= part.from && w + 1 <= part.to ? "bg-edge" : ""}`} />
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="black dots band border-y-4 border-edge [--dot:#3d3929]">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="title">Finish with <em>proof</em></h2>
            <p className="mt-5 max-w-lg">
              Your project goes on GitHub, where anyone can read the code. Your certificate has its own page, so an employer can check it in one click.
            </p>
            <p className="mt-5"><Link href="/verify" className="link">Check a certificate</Link></p>
          </div>
          <div className="paper rotate-2 rounded-3xl border-4 border-edge bg-ground p-8 text-center text-type shadow-[9px_9px_0_#b3a87f] md:p-12" aria-label="Example of a DATAIDEA certificate">
            <Logo className="text-2xl" />
            <p className="mt-6 text-base">This certifies that</p>
            <p className="font-serif text-3xl text-ink md:text-4xl">Your name</p>
            <p className="mt-3 text-base">completed Programming for Data Science</p>
            <p className="mt-6 font-mono text-sm text-mute">dataidea.org/verify/your-code</p>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="band">
          <div className="wrap">
            <h2 className="title">From people <em>who took it</em></h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="flex flex-col justify-between gap-8">
                  <blockquote className="bubble grow text-xl font-semibold text-ink">“{t.quote}”</blockquote>
                  <figcaption className="text-base"><strong className="text-ink">{t.name}</strong><br />{t.role}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="price" className="band">
        <div className="wrap">
          {cohort && price ? (
            <>
              <h2 className="title">{price.monthly ? <>Choose <em>how you pay</em></> : "One price for all 12 weeks"}</h2>
              <p className="mt-4">
                Cohort of {longDate(cohort.start_date)} to {longDate(cohort.end_date)}. {cohort.seats} seats.
              </p>
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                <div className="card khaki dots dots-corner flex flex-col">
                  <h3>Pay in full</h3>
                  <p className="mt-3 text-4xl font-black tracking-tight text-ink md:text-5xl">{ugx(price.now)}</p>
                  <p className="mt-3 mb-8">
                    One payment.{price.saving > 0 && <> You save <strong>{ugx(price.saving)}</strong>.</>}
                    {price.early && ` Early bird price until ${longDate(price.early.until)}, then ${ugx(cohort.price)}.`}
                  </p>
                  <Link href="/apply?plan=full" className="btn btn-primary mt-auto w-full">Apply and pay in full</Link>
                </div>
                {price.monthly && (
                  <div className="card flex flex-col">
                    <h3>Pay monthly</h3>
                    <p className="mt-3 text-4xl font-black tracking-tight text-ink md:text-5xl">
                      {ugx(price.monthly.price)} <span className="text-lg font-normal tracking-normal text-type">a month</span>
                    </p>
                    <p className="mt-3 mb-8">{price.monthly.months} payments. {ugx(price.monthly.total)} in total.</p>
                    <Link href="/apply?plan=monthly" className="btn btn-outline mt-auto w-full">Apply and pay monthly</Link>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="card">
              <h2 className="text-2xl md:text-3xl">The next cohort is being planned</h2>
              <p className="mt-4">Join the waiting list and we will write to you when dates and prices are set.</p>
              <Link href="/apply" className="btn btn-primary mt-6">{apply}</Link>
            </div>
          )}
        </div>
        <div className="wrap mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3>{price?.monthly ? "Both ways, you get" : "What you get"}</h3>
            <ul className="mt-4">
              {["Weekly live sessions and a community for questions", "A capstone project with feedback", "A certificate anyone can verify", "Study notes that stay free after the course"].map((item) => (
                <li key={item} className="flex gap-3 py-2.5 font-semibold text-ink">
                  <svg viewBox="0 0 24 24" className="mt-0.5 size-7 shrink-0 border-[3px] border-edge bg-signal text-black" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden><path d="M5 12.5l5 5L19.5 7" /></svg>
                  {item}
                </li>
              ))}
            </ul>
            {cohort?.team_price && (
              <p className="mt-6 text-base">
                Sending staff? {ugx(cohort.team_price)} per seat, with an invoice. <Link href="/teams" className="link">Talk to us</Link>
              </p>
            )}
          </div>
          <div>
            {cohort?.instructor_name && cohort.instructor_bio && (
              <div className="mb-8">
                <h3>Your instructor is {cohort.instructor_name}</h3>
                <p className="mt-1">{cohort.instructor_bio}</p>
              </div>
            )}
            <div className="space-y-7">
              {questions.map(([question, answer]) => (
                <details key={question} className="group">
                  <summary className="bubble flex cursor-pointer list-none items-center justify-between gap-4 rounded-[1.6rem]! px-5! py-3! font-bold text-ink shadow-none! [--tail:1.6rem] [&::-webkit-details-marker]:hidden">
                    {question}
                    <svg viewBox="0 0 24 24" className="size-5 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
                  </summary>
                  <p className="bubble mt-5 ml-8 rounded-[1.6rem]! bg-signal! px-5! py-3.5! text-black shadow-none! [--tail:calc(100%-3.4rem)]">{answer}</p>
                </details>
              ))}
            </div>
            <p className="mt-9"><a href={ask} className="link">Ask something else on WhatsApp</a></p>
          </div>
        </div>
      </section>

      <section id="free" className="band pt-0 md:pt-0">
        <div className="wrap">
          <h2 className="title">Not ready? <em>Start free</em></h2>
          <p className="mt-4 max-w-2xl">Our lesson notes are online, and free to read.</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {FREE.map(([name, text, href]) => (
              <li key={name}>
                <a href={href} className="tile block h-full transition-colors hover:bg-signal hover:text-black hover:[--ink:#0a0b0e]">
                  <span className="text-2xl font-black tracking-tight text-ink">{name}</span>
                  <span className="block">{text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
