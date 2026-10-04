import { posts } from "@/lib/db/schema";
import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BlogPostCardProps {
  post: typeof posts.$inferSelect & {
    href: string;
    image: string;
  };
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  const isFeatured = Boolean(post.featured);
  const tags = post.tags?.slice(0, 2) ?? [];
  const publishedDate = post.publishedAt
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(post.publishedAt))
    : null;

  return (
    <Link
      href={post.href}
      prefetch={false}
      className={`group overflow-hidden rounded-2xl border border-black/10 bg-white/35 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-black/25 dark:border-white/10 dark:bg-white/4 dark:hover:border-white/25 ${
        isFeatured ? "md:col-span-2" : "md:col-span-1"
      }`}
    >
      <div className={isFeatured ? "grid md:grid-cols-[1.15fr_0.85fr]" : ""}>
        <div
          className={`relative overflow-hidden border-b border-black/10 bg-neutral-100 dark:border-white/10 dark:bg-neutral-950 ${
            isFeatured
              ? "aspect-video md:aspect-auto md:min-h-80"
              : "aspect-video"
          }`}
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes={isFeatured ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
            className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
        </div>

        <div className="flex min-w-0 flex-col justify-between gap-10 p-5 md:p-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
              <span>{isFeatured ? "Featured article" : "Article"}</span>
              <span className="flex shrink-0 items-center gap-1">
                <Clock size={11} />
                {post.readingTime || 1} min
              </span>
            </div>

            <div className="mt-6">
              <div className="flex items-start justify-between gap-4">
                <h2 className={`line-clamp-3 font-semibold leading-[1.05] tracking-[-0.045em] text-neutral-950 transition-colors group-hover:text-neutral-600 dark:text-white dark:group-hover:text-neutral-300 ${isFeatured ? "text-3xl md:text-4xl" : "text-2xl"}`}>
                  {post.title}
                </h2>
                <ArrowUpRight
                  size={19}
                  className="mt-1 shrink-0 text-neutral-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
              <p className="mt-5 line-clamp-4 max-w-xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                {post.excerpt || "A note on building and understanding software."}
              </p>
            </div>
          </div>

          <div className="flex items-end justify-between gap-5 border-t border-black/10 pt-4 dark:border-white/10">
            <div className="min-w-0">
              {publishedDate && (
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                  {publishedDate}
                </p>
              )}
              {post.stack && post.stack.length > 0 && (
                <p className="mt-2 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                  {post.stack.join(" / ")}
                </p>
              )}
              {tags.length > 0 && (
                <p className="mt-2 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                  {tags.map((tag) => `#${tag}`).join("  ")}
                </p>
              )}
            </div>
            <span className="flex shrink-0 items-center gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-300">
              Read article
              <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}