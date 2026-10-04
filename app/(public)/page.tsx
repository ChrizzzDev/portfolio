import Hero from "@/components/Hero";
import { db } from "@/lib/db/database";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Terminal } from "lucide-react";
import Link from "next/link";
import { works } from "@/lib/works";

export const revalidate = 60;

export default async function Home() {
  const latestPosts = await db.query.posts.findMany({
    where: ({ published }, { eq }) => eq(published, true),
    orderBy: (p, { desc }) => [desc(p.publishedAt)],
    limit: 3,
  });

  const postCount = await db.query.posts.findMany({
    where: ({ published }, { eq }) => eq(published, true),
    columns: { id: true },
  });

  return (
    <div className="space-y-16 pb-32">
      <Hero />

      {latestPosts.length > 0 && (
        <section
          aria-labelledby="latest-writing-heading"
          className="mx-auto max-w-350 px-5 md:px-8"
        >
          <div className="grid gap-10 border-t border-black/10 pt-8 dark:border-white/10 md:grid-cols-[minmax(220px,0.65fr)_minmax(0,2fr)] md:gap-16 md:pt-10 lg:gap-24">
            <div className="flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                  <span>Latest writing</span>
                  <span className="text-neutral-300 dark:text-neutral-700">
                    {postCount.length}
                  </span>
                </div>
                <h2
                  id="latest-writing-heading"
                  className="mt-5 max-w-xs text-3xl font-semibold tracking-[-0.05em] text-neutral-950 sm:text-4xl dark:text-white"
                >
                  Notes from the systems layer.
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                  Essays on backend architecture, product engineering, and the
                  choices that keep software dependable.
                </p>
              </div>

              <Link
                href="/blog"
                className="group inline-flex w-fit items-center gap-2 border-b border-neutral-400 pb-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-600 dark:text-neutral-300 dark:hover:border-white dark:hover:text-white"
              >
                Browse all writing
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => {
              const coverImage =
                post.coverImage ||
                `https://picsum.photos/800/450?random=${post.id}`;
              return (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl border border-black/5 dark:border-white/5 bg-black/1 dark:bg-white/1 hover:bg-black/2 dark:hover:bg-white/2 transition-all backdrop-blur-sm overflow-hidden"
                >
                  <div className="aspect-video relative overflow-hidden bg-neutral-100 dark:bg-neutral-950 border-b border-black/5 dark:border-white/5">
                    <Image
                      src={coverImage}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-2 font-mono text-[10px] text-neutral-400">
                      <span>
                        {post.publishedAt instanceof Date
                          ? post.publishedAt.toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                              timeZone: "UTC",
                            })
                          : "00/00/0000"}
                      </span>
                      <span className="text-neutral-300 dark:text-neutral-700">
                        /
                      </span>
                      <span>{post.readingTime || 1} min read</span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 line-clamp-2 leading-snug group-hover:text-black dark:group-hover:text-white transition-colors">
                        {post.title}
                      </h3>
                      <ArrowUpRight
                        size={13}
                        className="text-neutral-400 shrink-0 mt-0.5 transition-all group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                    {post.excerpt && (
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    )}
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 font-mono text-[9px] text-neutral-500 dark:text-neutral-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
            </div>
          </div>
        </section>
      )}

      <section
        aria-labelledby="selected-work-heading"
        className="mx-auto max-w-350 px-5 md:px-8"
      >
        <div className="grid gap-10 border-t border-black/10 pt-8 dark:border-white/10 md:grid-cols-[minmax(220px,0.65fr)_minmax(0,2fr)] md:gap-16 md:pt-10 lg:gap-24">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                <Terminal size={13} strokeWidth={1.7} />
                <span>Selected work</span>
              </div>
              <h2
                id="selected-work-heading"
                className="mt-5 max-w-xs text-3xl font-semibold tracking-[-0.05em] text-neutral-950 sm:text-4xl dark:text-white"
              >
                Systems made useful.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                A few products, tools, and platforms shaped from the backend up.
              </p>
            </div>

            <Link
              href="/works"
              className="group inline-flex w-fit items-center gap-2 border-b border-neutral-400 pb-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-600 dark:text-neutral-300 dark:hover:border-white dark:hover:text-white"
            >
              View all work
              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {works.slice(0, 3).map((work) => {
              const href = work.link?.href || "/works";
              const isExternal = href.startsWith("http");

              return (
                <Link
                  key={work.name}
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  className="group overflow-hidden rounded-2xl border border-black/10 bg-white/40 transition-transform hover:-translate-y-1 dark:border-white/10 dark:bg-white/4"
                >
                  <div className="relative aspect-4/3 overflow-hidden border-b border-black/10 bg-neutral-100 dark:border-white/10 dark:bg-neutral-950">
                    {work.image ? (
                      <Image
                        src={work.image}
                        alt={`${work.name} project preview`}
                        fill
                        className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                      />
                    ) : (
                      <div className="flex h-full items-end bg-neutral-900 p-5 text-white">
                        <span className="font-mono text-xs">Work in progress</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-semibold tracking-tight text-neutral-950 dark:text-white">
                          {work.name}
                        </h3>
                        <p className="mt-2 text-xs leading-5 text-neutral-500 dark:text-neutral-400">
                          {work.description}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="mt-0.5 shrink-0 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>
                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                      {work.stack.join(" / ") || "In progress"}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-350 px-5 md:px-8">
        <div className="grid gap-8 rounded-2xl bg-neutral-950 px-6 py-10 text-white dark:bg-white dark:text-neutral-950 md:grid-cols-[1fr_auto] md:items-end md:px-10 md:py-12">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 dark:text-neutral-500">
              Open to thoughtful collaborations
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl md:text-5xl">
              Have something worth building?
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-white/60 dark:text-neutral-600">
              Tell me what you are working on. I am always interested in clear
              problems, ambitious products, and solid engineering.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-neutral-950 transition-transform hover:-translate-y-0.5 active:translate-y-px dark:bg-neutral-950 dark:text-white"
          >
            Start a conversation
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
