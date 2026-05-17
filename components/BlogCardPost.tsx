// components/BlogCardPost.tsx
"use client";

import { posts } from "@/lib/db/schema";
import { cn } from "@/lib/utils";
import { Clock, ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BlogPostCardProps {
  post: typeof posts.$inferSelect & {
    href: string;
    image: string;
  };
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Link
      href={post.href}
      prefetch={false}
      className={cn(
        "group block rounded-2xl border transition-all duration-200 overflow-hidden",
        "bg-white dark:bg-neutral-900/30",
        "border-black/5 dark:border-white/5",
        "hover:border-black/10 dark:hover:border-white/10 hover:bg-black/1 dark:hover:bg-white/1 backdrop-blur-sm",
        post.featured ? "md:col-span-4" : "md:col-span-2",
      )}
    >
      <div
        className={cn(
          "p-2 flex h-full gap-4",
          post.featured ? "flex-col md:flex-row" : "flex-col",
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-xl border border-black/5 dark:border-white/5 shrink-0 bg-neutral-100 dark:bg-neutral-950",
            post.featured
              ? "md:w-1/2 w-full aspect-video md:aspect-auto md:min-h-55"
              : "w-full aspect-video",
          )}
        >
          <Image
            src={post.image}
            alt={post.title}
            width={800}
            height={450}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
          />
          {post.featured && (
            <div className="absolute top-3 left-3 bg-neutral-900/80 backdrop-blur-md text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded-lg flex items-center gap-1 font-mono text-[9px] font-bold tracking-wider uppercase">
              <Star size={10} className="fill-amber-500/20" />
              FEATURED_NODE
            </div>
          )}
        </div>

        {/* CONTENEDOR DE TELEMETRÍA Y TEXTO */}
        <div
          className={cn(
            "p-2 flex flex-col justify-between flex-1 min-w-0",
            post.featured ? "md:py-3 md:pr-3 md:pl-0" : "w-full",
          )}
        >
          <div className="space-y-3">
            {/* CABECERA DE METADATOS COMPACTA */}
            <div className="flex items-center justify-between gap-4 font-mono text-[10px]">
              <div className="flex flex-wrap gap-1 min-w-0">
                {post.tags && post.tags.length > 0 ? (
                  post.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-neutral-400 dark:text-neutral-500 uppercase tracking-tight font-bold"
                    >
                      #{tag}
                    </span>
                  ))
                ) : post.stack && post.stack.length > 0 ? (
                  post.stack.slice(0, 2).map((tech) => (
                    <span
                      key={tech}
                      className="text-neutral-400 dark:text-neutral-500"
                    >
                      {tech}
                    </span>
                  ))
                ) : (
                  // eslint-disable-next-line react/jsx-no-comment-textnodes
                  <span className="text-neutral-300 dark:text-neutral-700">
                    //log_void
                  </span>
                )}
              </div>

              <span className="text-neutral-400 dark:text-neutral-500 flex items-center gap-1 shrink-0 font-bold">
                <Clock size={11} />
                {post.readingTime || 1}M_READ
              </span>
            </div>

            {/* CUERPO SEMÁNTICO */}
            <div className="space-y-1.5">
              <h3 className="text-base font-bold tracking-tight text-neutral-800 dark:text-neutral-100 group-hover:text-black dark:group-hover:text-white transition-colors flex items-start justify-between gap-2">
                <span className="line-clamp-2 leading-snug">{post.title}</span>
                <ArrowUpRight
                  size={14}
                  className="text-neutral-400 dark:text-neutral-600 shrink-0 mt-1 transition-all group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </h3>

              <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-3 leading-relaxed font-sans">
                {post.excerpt ||
                  "_Telemetry description log was left blank during publication source compiling._"}
              </p>
            </div>
          </div>

          {post.stack && post.stack.length > 0 && (
            <div className="flex items-center gap-1.5 pt-4 mt-4 border-t border-black/5 dark:border-white/5 overflow-hidden">
              <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 dark:text-neutral-600 font-bold shrink-0">
                Stack:
              </span>
              <div className="flex items-center gap-1 truncate font-mono text-[9px] text-neutral-400 dark:text-neutral-500">
                {post.stack.map((tech, idx) => (
                  <span key={tech} className="truncate">
                    {tech}
                    {idx < post.stack!.length - 1 ? "," : ""}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
