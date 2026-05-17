"use client";

import { posts } from "@/lib/db/schema";
import { cn } from "@/lib/utils";
import {
  PenBox,
  Trash2,
  Eye,
  EyeOff,
  Loader2,
  Star,
  Clock,
} from "lucide-react";
import { useTransition } from "react";
import Tooltip from "../ToolTip";
import { deletePost, toggleVisibility } from "@/actions/posts";
import Link from "next/link";

interface PostEntryProps {
  post: typeof posts.$inferSelect & {
    formattedDate: string;
  };
}

export default function PostEntry({ post }: PostEntryProps) {
  const [pending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm(`CRITICAL_ACTION: Purge item ID [${post.id}] permanently?`)) {
      startTransition(async () => {
        await deletePost(post.id);
      });
    }
  };

  const handleVisibility = () => {
    startTransition(async () => {
      await toggleVisibility(post.id, !!post.published);
    });
  };

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-12 items-center gap-4 p-4 transition-all duration-150",
        "bg-transparent hover:bg-black/2 dark:hover:bg-white/2",
        post.featured && "bg-amber-500/1 dark:bg-amber-500/2",
        pending && "opacity-40 pointer-events-none bg-red-500/2",
      )}
    >
      <div className="col-span-1 hidden md:flex items-center gap-2">
        <span className="font-mono text-xs font-bold text-neutral-400 dark:text-neutral-500">
          #{String(post.id).padStart(3, "0")}
        </span>
        {post.featured && (
          <Tooltip content="Featured Content Node">
            <Star
              size={11}
              className="text-amber-500 fill-amber-500/20 shrink-0"
            />
          </Tooltip>
        )}
      </div>

      <div className="col-span-12 md:col-span-5 min-w-0 space-y-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-neutral-400 dark:text-neutral-500 md:hidden">
            #{String(post.id).padStart(3, "0")} {post.featured && "★"} —
          </span>
          <h2 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100 truncate">
            {post.title}
          </h2>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
          <span className="truncate">slug://{post.slug || "null_pointer"}</span>
          <span className="flex items-center gap-1 shrink-0 text-neutral-400/70">
            <Clock size={10} /> {post.readingTime || 1}m
          </span>
        </div>
      </div>

      <div className="col-span-12 md:col-span-2 flex flex-wrap gap-1 min-w-0">
        {post.tags && post.tags.length > 0 ? (
          post.tags.slice(0, 5).map((tag, idx) => (
            <span
              key={idx}
              className="px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 font-mono text-[9px] text-neutral-500 dark:text-neutral-400 truncate max-w-20"
            >
              #{tag}
            </span>
          ))
        ) : (
          <span className="font-mono text-[9px] text-neutral-400/40">
            no_tags
          </span>
        )}
      </div>

      <div className="col-span-6 md:col-span-2 md:text-center flex md:justify-center">
        <span
          className={cn(
            "px-2 py-0.5 rounded font-mono text-[9px] font-bold border tracking-wider",
            post.published
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
              : "bg-amber-500/10 border-amber-500/20 text-amber-500",
          )}
        >
          {post.published ? "NODE_LIVE" : "STAGING_DRAFT"}
        </span>
      </div>

      <div className="col-span-6 md:col-span-1 md:text-right">
        <p className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
          {post.formattedDate}
        </p>
      </div>

      <div className="col-span-12 md:col-span-1 flex items-center justify-end gap-1.5 pt-2 md:pt-0 border-t border-black/5 md:border-none dark:border-white/5">
        <Tooltip
          content={
            post.published
              ? "Halt deployment (Draft)"
              : "Deploy to live network"
          }
        >
          <button
            type="button"
            disabled={pending}
            onClick={handleVisibility}
            className={cn(
              "p-1.5 rounded-lg border text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer",
              "border-black/5 dark:border-white/10 bg-black/1 dark:bg-white/5",
              pending && "opacity-50",
            )}
          >
            {pending ? (
              <Loader2 size={13} className="animate-spin" />
            ) : post.published ? (
              <Eye size={13} />
            ) : (
              <EyeOff size={13} />
            )}
          </button>
        </Tooltip>

        <Tooltip content="Modify source blueprint">
          <Link
            href={`/admin/posts/${post.id}`}
            className="p-1.5 rounded-lg border border-black/5 dark:border-white/10 bg-black/1 dark:bg-white/5 text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <PenBox size={13} />
          </Link>
        </Tooltip>

        <Tooltip content="Purge from core matrix">
          <button
            type="button"
            disabled={pending}
            onClick={handleDelete}
            className="p-1.5 rounded-lg border border-red-200/40 dark:border-red-950/30 bg-black/1 dark:bg-white/5 text-neutral-400 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer disabled:opacity-50"
          >
            <Trash2 size={13} />
          </button>
        </Tooltip>
      </div>
    </div>
  );
}
