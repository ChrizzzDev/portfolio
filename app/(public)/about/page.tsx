import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Hector Morett, a Computer Systems Engineering student focused on backend architecture and product engineering.",
  alternates: { canonical: "/about" },
};

const snapshot = [
  { label: "Based in", value: "Jalisco, Mexico" },
  { label: "Studying", value: "Computer Systems Engineering" },
  { label: "Learning", value: "Japanese, currently N5" },
  { label: "Outside work", value: "Photography and language study" },
] as const;

const capabilities = [
  {
    title: "Backend architecture",
    description:
      "APIs, data flows, authentication, and the decisions that make a system understandable six months later.",
    tools: "Node.js / Bun / TypeScript / Java",
  },
  {
    title: "Product engineering",
    description:
      "Turning a rough idea into a focused product with a clear interface and a dependable foundation underneath.",
    tools: "Next.js / React / SvelteKit / Tailwind CSS",
  },
  {
    title: "Data and delivery",
    description:
      "Modeling information carefully, choosing practical infrastructure, and making deployment part of the design.",
    tools: "MySQL / Drizzle ORM / Oracle Cloud",
  },
] as const;

const principles = [
  {
    number: "01",
    title: "Understand the system",
    description:
      "I trace a problem back to its constraints before reaching for a framework or a shortcut.",
  },
  {
    number: "02",
    title: "Make the structure visible",
    description:
      "Good software should be legible to the next person who has to change it.",
  },
  {
    number: "03",
    title: "Keep learning in public",
    description:
      "Language study, photography, and engineering all sharpen the same habit: paying attention.",
  },
] as const;

export default function About() {
  return (
    <main className="mx-auto max-w-350 px-5 pb-32 pt-16 md:px-8 md:pt-20">
      <header className="max-w-4xl border-b border-black/10 pb-12 dark:border-white/10 md:pb-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
          About Hector Morett
        </p>
        <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.07em] text-neutral-950 sm:text-6xl md:text-8xl dark:text-white">
          I build software systems that make complex work feel clear.
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-7 text-neutral-600 dark:text-neutral-400 md:text-lg">
          I am a Computer Systems Engineering student focused on backend
          architecture and product engineering. I care about what happens
          beneath the interface: the structure, decisions, and habits that make
          software dependable.
        </p>
      </header>

      <section className="grid gap-12 border-b border-black/10 py-16 dark:border-white/10 md:grid-cols-[minmax(0,1.45fr)_minmax(260px,0.55fr)] md:gap-20 md:py-24">
        <div className="max-w-3xl space-y-6 text-base leading-8 text-neutral-600 dark:text-neutral-400">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] text-neutral-950 dark:text-white md:text-3xl">
            What I do
          </h2>
          <p>
            I build the parts of a product that need to hold together: APIs,
            authentication, data models, application logic, and the interfaces
            that make those systems useful to people.
          </p>
          <p>
            I am still early in my career, but I have a clear direction. I want
            to work on software where careful thinking matters more than noise,
            and where the result is simple to use because the underlying system
            was designed well.
          </p>
        </div>

        <dl className="border-t border-black/10 pt-5 dark:border-white/10">
          {snapshot.map(({ label, value }) => (
            <div
              key={label}
              className="grid grid-cols-[92px_1fr] gap-4 border-b border-black/10 py-4 dark:border-white/10"
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                {label}
              </dt>
              <dd className="text-sm leading-5 text-neutral-800 dark:text-neutral-200">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-b border-black/10 py-16 dark:border-white/10 md:py-24">
        <div className="mb-10 max-w-xl md:mb-14">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
            Capabilities
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-neutral-950 sm:text-4xl dark:text-white">
            Where I can contribute.
          </h2>
        </div>

        <div className="grid gap-0 border-t border-black/10 dark:border-white/10 md:grid-cols-3 md:divide-x md:divide-black/10 md:dark:divide-white/10">
          {capabilities.map((capability) => (
            <article
              key={capability.title}
              className="border-b border-black/10 py-7 md:border-b-0 md:px-7 md:first:pl-0 md:last:pr-0 dark:border-white/10"
            >
              <h3 className="text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                {capability.title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                {capability.description}
              </p>
              <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.13em] text-neutral-400">
                {capability.tools}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-10 border-b border-black/10 py-16 dark:border-white/10 md:grid-cols-[minmax(220px,0.65fr)_minmax(0,2fr)] md:gap-20 md:py-24">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
            How I work
          </p>
          <h2 className="mt-5 max-w-xs text-3xl font-semibold tracking-[-0.05em] text-neutral-950 sm:text-4xl dark:text-white">
            Curiosity, structure, practice.
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:gap-7">
          {principles.map((principle) => (
            <article key={principle.number}>
              <span className="font-mono text-[10px] text-neutral-400">
                {principle.number}
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6 pt-16 md:flex-row md:items-end md:justify-between md:pt-20">
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.05em] text-neutral-950 sm:text-4xl dark:text-white">
            Have a system to untangle?
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">
            I am interested in thoughtful products, backend problems, and teams
            that care about the quality of the thing they are making.
          </p>
        </div>
        <Link
          href="/contact"
          className="group inline-flex h-12 w-fit items-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:translate-y-px dark:bg-white dark:text-neutral-950"
        >
          Start a conversation
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </section>
    </main>
  );
}