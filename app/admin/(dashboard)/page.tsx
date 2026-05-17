import {
  LayoutDashboard,
  FileText,
  Plus,
  Image as ImageIcon,
  ExternalLink,
  ArrowRight,
  PenBox,
  Star,
} from "lucide-react";
import { db } from "@/lib/db/database";
import { posts } from "@/lib/db/schema";
import { sql, desc } from "drizzle-orm";
import SignOutButton from "@/components/admin/SignOutButton";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [statsQuery, recentPosts] = await Promise.all([
    db
      .select({
        total: sql<number>`count(*)`,
        published: sql<number>`count(case when ${posts.published} = true then 1 end)`,
        drafts: sql<number>`count(case when ${posts.published} = false then 1 end)`,
      })
      .from(posts),
    db.query.posts.findMany({
      limit: 4,
      orderBy: [desc(posts.updatedAt)],
    }),
  ]);

  const stats = statsQuery[0] || { total: 0, published: 0, drafts: 0 };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-black/5 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-black/5 dark:bg-white/5 text-neutral-500 dark:text-neutral-400">
            <LayoutDashboard size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Dashboard Overview
            </h1>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              Welcome back. System control operational.
            </p>
          </div>
        </div>
        <SignOutButton />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl border border-black/5 dark:border-white/5 bg-black/1 dark:bg-white/1">
          <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
            Total Inventory
          </h3>
          <p className="text-3xl font-bold mt-2 text-neutral-900 dark:text-white font-mono">
            {stats.total}
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-black/5 dark:border-white/5 bg-black/1 dark:bg-white/1">
          <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
            Live Clusters
          </h3>
          <p className="text-3xl font-bold mt-2 text-emerald-500 font-mono">
            {stats.published}
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-black/5 dark:border-white/5 bg-black/1 dark:bg-white/1">
          <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
            Draft Staging
          </h3>
          <p className="text-3xl font-bold mt-2 text-amber-500 font-mono">
            {stats.drafts}
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-black/5 dark:border-white/5 bg-black/1 dark:bg-white/1">
          <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
            System Status
          </h3>
          <p className="text-sm font-bold mt-4 text-emerald-500 flex items-center gap-1.5 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            ONLINE_NODES
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-2">
              <FileText size={14} /> Recent Terminal Deployments
            </h2>
            <Link
              href="/admin/posts"
              className="text-[10px] font-mono uppercase text-neutral-400 hover:text-neutral-900 dark:hover:text-white flex items-center gap-1 transition-colors"
            >
              View All <ArrowRight size={10} />
            </Link>
          </div>

          <div className="border border-black/5 dark:border-white/5 rounded-2xl overflow-hidden bg-black/1 dark:bg-white/1 divide-y divide-black/5 dark:divide-white/5">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className={cn(
                  "p-4 flex items-center justify-between hover:bg-black/2 dark:hover:bg-white/2 transition-colors gap-4",
                  post.featured && "bg-amber-500/0.5 dark:bg-amber-500/1",
                )}
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    {post.featured && (
                      <Star
                        size={11}
                        className="text-amber-500 fill-amber-500/10 shrink-0"
                      />
                    )}
                    <h4 className="text-sm font-semibold truncate text-neutral-800 dark:text-neutral-200">
                      {post.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[10px] text-neutral-400 dark:text-neutral-500 truncate">
                    <span className="truncate">/{post.slug}</span>
                    <span className="shrink-0 text-neutral-300 dark:text-neutral-700">
                      |
                    </span>
                    <span className="shrink-0">
                      {post.readingTime || 1} min read
                    </span>

                    {post.tags && post.tags.length > 0 && (
                      <>
                        <span className="shrink-0 text-neutral-300 dark:text-neutral-700">
                          |
                        </span>
                        <span className="text-neutral-400/80 truncate font-bold">
                          #{post.tags[0]}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-md font-mono text-[9px] font-bold border",
                      post.published
                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
                        : "bg-amber-500/10 border-amber-500/20 text-amber-500",
                    )}
                  >
                    {post.published ? "LIVE" : "DRAFT"}
                  </span>

                  <Link
                    href={`/admin/posts/${post.id}`}
                    prefetch={false}
                    className="p-1.5 rounded-lg border border-black/5 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                  >
                    <PenBox size={12} />
                  </Link>
                </div>
              </div>
            ))}
            {recentPosts.length === 0 && (
              <div className="p-8 text-center font-mono text-xs text-neutral-400">
                NO_POSTS_LOCATED_IN_DATABASE_CORE
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
            System Control Actions
          </h2>

          <div className="grid grid-cols-1 gap-3">
            <Link
              href="/admin/posts/new"
              className="p-4 rounded-xl border border-black/5 dark:border-white/5 bg-black/1 dark:bg-white/1 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-black">
                  <Plus size={14} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                    Initialize Post
                  </p>
                  <p className="text-[10px] text-neutral-400 font-mono mt-0.5">
                    Build new matrix payload
                  </p>
                </div>
              </div>
              <ArrowRight
                size={12}
                className="text-neutral-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0"
              />
            </Link>

            <Link
              href="/admin/media"
              className="p-4 rounded-xl border border-black/5 dark:border-white/5 bg-black/1 dark:bg-white/1 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-black/5 dark:bg-white/5 text-neutral-500">
                  <ImageIcon size={14} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                    Media Center
                  </p>
                  <p className="text-[10px] text-neutral-400 font-mono mt-0.5">
                    Inspect R2 cloud buckets
                  </p>
                </div>
              </div>
              <ArrowRight
                size={12}
                className="text-neutral-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0"
              />
            </Link>

            <Link
              href="/"
              target="_blank"
              className="p-4 rounded-xl border border-black/5 dark:border-white/5 bg-black/1 dark:bg-white/1 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-black/5 dark:bg-white/5 text-neutral-500">
                  <ExternalLink size={14} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                    Production Node
                  </p>
                  <p className="text-[10px] text-neutral-400 font-mono mt-0.5">
                    Inspect live deployment
                  </p>
                </div>
              </div>
              <ArrowRight
                size={12}
                className="text-neutral-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
