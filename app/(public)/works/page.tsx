import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { works } from "@/lib/works";

export const metadata: Metadata = {
  title: "Projects & Works",
  description:
    "A selection of software projects, products, and systems built by Hector Morett.",
  alternates: { canonical: "/works" },
  keywords: [
    "Software Projects",
    "Backend Architecture",
    "Next.js Applications",
    "TypeScript Projects",
  ],
};

export default function Works() {
  return (
    <main className="mx-auto max-w-350 px-5 pb-32 pt-16 md:px-8 md:pt-20">
      <header className="max-w-4xl border-b border-black/10 pb-12 dark:border-white/10 md:pb-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
          Selected work
        </p>
        <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.07em] text-neutral-950 sm:text-6xl md:text-8xl dark:text-white">
          Software built to be useful.
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-7 text-neutral-600 dark:text-neutral-400 md:text-lg">
          A mix of products, tools, and experiments across backend systems,
          product engineering, and the interfaces that bring them to life.
        </p>
      </header>

      <section
        aria-label="Project archive"
        className="grid gap-5 pt-12 md:grid-cols-2 md:pt-16"
      >
        {works.map((work, index) => {
          const isWIP = work.name === "Work In Progress";
          const isFeatured = index === 0;
          const href = work.link?.href;
          const to = work.link?.to;
          const isExternal = href?.startsWith("http") ?? false;
          const cardClassName = `group overflow-hidden rounded-2xl border transition-transform duration-500 ${
            isFeatured ? "md:col-span-2" : "md:col-span-1"
          } ${
            isWIP
              ? "border-dashed border-black/15 dark:border-white/15"
              : "border-black/10 hover:-translate-y-1 dark:border-white/10"
          }`;

          const cardContent = (
            <>
              {work.image ? (
                <div
                  className={`relative overflow-hidden border-b border-black/10 bg-neutral-100 dark:border-white/10 dark:bg-neutral-950 ${
                    isFeatured ? "aspect-2/1" : "aspect-4/3"
                  }`}
                >
                  <Image
                    src={work.image}
                    alt={`${work.name} project preview`}
                    fill
                    className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    unoptimized={work.image.endsWith(".svg")}
                  />
                </div>
              ) : (
                <div className="flex aspect-[2.2/1] items-end border-b border-dashed border-black/10 bg-neutral-100 p-6 dark:border-white/10 dark:bg-neutral-900">
                  <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    In progress
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-6 bg-white/35 p-6 dark:bg-white/4 md:p-7">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                      {work.roles?.join(" / ") || "Personal project"}
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-neutral-950 dark:text-white">
                      {work.name}
                    </h2>
                  </div>
                  {!isWIP && (
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-neutral-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  )}
                </div>

                <p className="max-w-2xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                  {work.description}
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-black/10 pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400 dark:border-white/10">
                  {work.stack.length > 0 ? (
                    work.stack.map((tech) => <span key={tech}>{tech}</span>)
                  ) : (
                    <span>New work in progress</span>
                  )}
                </div>
              </div>
            </>
          );

          if (!href) {
            return (
              <article key={work.name} className={cardClassName}>
                {cardContent}
              </article>
            );
          }

          return (
            <Link
              key={work.name}
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className={cardClassName}
            >
              {cardContent}
            </Link>
          );
        })}
      </section>

      <section className="mt-24 border-t border-black/10 pt-10 dark:border-white/10 md:mt-32 md:flex md:items-end md:justify-between md:gap-10">
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.05em] text-neutral-950 sm:text-4xl dark:text-white">
            Have a problem worth solving?
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">
            I am interested in thoughtful products and the systems that make
            them work.
          </p>
        </div>
        <Link
          href="/contact"
          className="group mt-7 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:translate-y-px dark:bg-white dark:text-neutral-950 md:mt-0"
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