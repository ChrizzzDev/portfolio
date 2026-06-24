import Hero from "@/components/Hero";
import { db } from "@/lib/db/database";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, FileCode, Terminal } from "lucide-react";
import Link from "next/link";
import { works } from "@/lib/works";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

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
    <div className="space-y-24 pb-32">
      <Hero />

      {/* LATEST INSIGHTS */}
      {latestPosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 space-y-6">
          <div className="flex items-center justify-between dark:border-white/10 pb-4">
            <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
              <FileCode size={14} />
              <span>LATEST_INSIGHTS</span>
              <span className="text-neutral-300 dark:text-neutral-700">
                [{postCount.length}]
              </span>
            </div>
            <Link
              href="/blog"
              className="group text-[10px] font-mono uppercase tracking-wider text-neutral-400 hover:text-neutral-900 dark:hover:text-white flex items-center gap-1 transition-colors"
            >
              View All
              <ArrowRight
                size={10}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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
                      unoptimized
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
        </section>
      )}

      {/* SELECTED DEPLOYMENTS */}
      <section className="max-w-6xl mx-auto px-6 space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
            <Terminal size={14} />
            <span>SELECTED_DEPLOYMENTS</span>
          </div>
          <Link
            href="/works"
            className="group text-[10px] font-mono uppercase tracking-wider text-neutral-400 hover:text-neutral-900 dark:hover:text-white flex items-center gap-1 transition-colors"
          >
            View All
            <ArrowRight
              size={10}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {works.slice(0, 3).map((work) => (
            <div
              key={work.name}
              className={cn(
                "group p-6 rounded-2xl border border-black/5 dark:border-white/5 bg-black/1 dark:bg-white/1 hover:bg-black/2 dark:hover:bg-white/2 transition-all backdrop-blur-sm",
                work.link && "cursor-pointer",
              )}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
                  {work.stack.join(" • ") || "stack_undefined"}
                </span>
              </div>
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                {work.name}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
                {work.description}
              </p>
              {work.link && (
                <Link
                  href={work.link.href}
                  target="_blank"
                  className="inline-flex items-center gap-1 mt-5 text-xs font-mono text-blue-500 hover:text-blue-400 transition-colors group/link"
                >
                  Explore project
                  <ArrowRight
                    size={10}
                    className="transition-transform group-hover/link:translate-x-0.5"
                  />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6">
        <div className="relative p-8 md:p-12 rounded-[32px] border border-black/5 dark:border-white/10 bg-white/40 dark:bg-neutral-900/20 backdrop-blur-2xl text-center space-y-4 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-500/5 blur-[100px] rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-500/5 blur-[100px] rounded-full" />

          <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-neutral-400 relative">
            COLLABORATION_SIGNAL
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-black dark:text-white relative">
            Let&apos;s build something together.
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto relative">
            Whether you have a project in mind or just want to connect — I&apos;m
            always open to interesting conversations.
          </p>
          <Link
            href="/contact"
            className="group inline-flex h-11 px-6 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-black text-sm font-semibold items-center gap-2 transition-all hover:opacity-90 shadow-md relative mt-2"
          >
            Start a conversation
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
