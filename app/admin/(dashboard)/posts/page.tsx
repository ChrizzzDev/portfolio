import PostEntry from "@/components/admin/PostEntry";
import { db } from "@/lib/db/database";
import { FileCode, Plus } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function PostsPage() {
  const allPosts = await db.query.posts.findMany({
    orderBy: (p, { desc }) => [desc(p.id)],
  });

  const processedPosts = allPosts.map((post) => ({
    ...post,
    formattedDate: post.createdAt
      ? new Date(post.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        })
      : "00/00/0000",
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-black/5 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-black/5 dark:bg-white/5 text-neutral-500 dark:text-neutral-400">
            <FileCode size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-mono tracking-tight text-neutral-900 dark:text-white">
              POST_INDEX_REGISTRY
            </h1>
            <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-0.5">
              Querying table &apos;posts&apos; from Local Node Database.
            </p>
          </div>
        </div>

        <Link
          href="/admin/posts/new"
          className="h-9 px-4 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-black font-mono text-xs font-bold flex items-center gap-2 transition-all hover:opacity-90 cursor-pointer shadow-sm"
        >
          <Plus size={14} />
          CREATE_NEW_ENTRY
        </Link>
      </div>

      <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 font-mono text-[10px] font-bold text-neutral-400 tracking-wider uppercase border-b border-black/5 dark:border-white/5">
        <div className="col-span-1">ID</div>
        <div className="col-span-6">Deployment Meta & Slugs</div>
        <div className="col-span-2 text-center">Status Cluster</div>
        <div className="col-span-1 text-right">Timestamp</div>
        <div className="col-span-2 text-right">Operations</div>
      </div>

      <div className="divide-y divide-black/5 dark:divide-white/5 border border-black/5 dark:border-white/10 rounded-2xl bg-black/1 dark:bg-white/1">
        {processedPosts.map((post) => (
          <PostEntry key={post.id} post={post} />
        ))}

        {processedPosts.length === 0 && (
          <div className="p-12 text-center font-mono text-xs text-neutral-400">
            ERR_ZERO_ENTRIES: Database returns empty set.
          </div>
        )}
      </div>
    </div>
  );
}
