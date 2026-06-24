import BlogPostCard from "@/components/BlogCardPost";
import { db } from "@/lib/db/database";
import { Folder } from "lucide-react";
import { cache } from "react";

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
    <section className="max-w-7xl mx-auto px-6 py-10 space-y-8">
      <header className="block md:flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-neutral-400 dark:text-neutral-500">
          <Folder size={14} />
          <span>DIR://ROOT/PUBLIC_INDEX_BLOG</span>
        </div>
        <div className="mt-2 md:mt-0 font-mono text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-bold">
          Active_Nodes: [ {processedEntries.length} ]
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-5 grid-flow-row-dense">
        {processedEntries.map((post) => (
          <BlogPostCard post={post} key={post.id} />
        ))}

        {processedEntries.length === 0 && (
          <div className="col-span-full border border-dashed border-black/10 dark:border-white/10 rounded-2xl p-12 bg-black/0.5 dark:bg-white/0.5 flex flex-col items-center justify-center text-center max-w-xl mx-auto w-full my-12">
            <p className="font-mono text-xs text-red-500 font-bold uppercase tracking-wider mb-2">
              ERR_NODES_NOT_FOUND
            </p>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 font-mono leading-relaxed">
              No articles have bypassed the staging filters yet. The local
              database cluster returned an empty matrix block. Please check the
              administrative telemetry dashboard at a later cycle.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
