import BlogPostCard from "@/components/BlogCardPost";
import { db } from "@/lib/db/database";
import { cache } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes from Hector Morett on backend architecture, product engineering, and building dependable software.",
  alternates: { canonical: "/blog" },
};

export const revalidate = 60;

const getPosts = cache(async () => {
  return db.query.posts.findMany({
    where: ({ published }, { eq }) => eq(published, true),
    orderBy: (p, { desc }) => [desc(p.publishedAt)],
  });
});

export default async function Blog() {
  const entries = await getPosts();

  const processedEntries = entries.map((entry, index) => ({
    ...entry,
    href: `/blog/${entry.slug}`,
    image: entry.coverImage || `https://picsum.photos/800/450?random=${index}`,
  }));

  return (
    <main className="mx-auto max-w-350 px-5 pb-32 pt-16 md:px-8 md:pt-20">
      <header className="max-w-4xl border-b border-black/10 pb-12 dark:border-white/10 md:pb-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
          Writing / {processedEntries.length} posts
        </p>
        <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.07em] text-neutral-950 sm:text-6xl md:text-8xl dark:text-white">
          Notes on building software.
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-7 text-neutral-600 dark:text-neutral-400 md:text-lg">
          Thoughts on backend architecture, product engineering, and the choices
          that make digital systems easier to understand.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 pt-12 md:grid-cols-2 md:pt-16">
        {processedEntries.map((post) => (
          <BlogPostCard post={post} key={post.id} />
        ))}

        {processedEntries.length === 0 && (
          <div className="col-span-full max-w-xl border-t border-dashed border-black/15 py-12 dark:border-white/15">
            <p className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              Nothing published yet.
            </p>
            <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
              New writing will appear here as it is ready.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
