import { posts } from "@/lib/db/schema";
import { cn } from "@/lib/utils";
import { PenBox, Trash2, Eye } from 'lucide-react';

export default function PostEntry(post: typeof posts.$inferSelect) {
    return (
        <div
            key={post.id}
            className={cn(
                "group block rounded-[26px] border transition-all duration-300 p-6",
                "dark:border-white/10 dark:bg-neutral-500/10 dark:backdrop-blur-md",
                "border-black/5 bg-white/40 backdrop-blur-2xl shadow-sm hover:shadow-md"
            )}
        >
            <div>
                <h2 className="text-xl font-bold text-black/70 dark:text-white leading-tight">
                    {post.title}
                </h2>
            </div>
            <div className="flex flex-col gap-2 py-4">
                <p className="line-clamp-3 text-sm text-muted-foreground">
                    {post.excerpt}
                </p>
            </div>

            <div>
                <p className="text-xs text-muted-foreground">
                    {new Date(post.createdAt!).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                    })}
                </p>
            </div>

            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="cursor-pointer p-2 rounded-full bg-white/80 dark:bg-neutral-700/80 hover:bg-white dark:hover:bg-neutral-700 transition-colors duration-300">
                    <PenBox className="w-4 h-4" />
                </button>
            </div>

            <div className="absolute top-4 right-14 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="cursor-pointer p-2 rounded-full bg-white/80 dark:bg-neutral-700/80 hover:bg-white dark:hover:bg-neutral-700 transition-colors duration-300">
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>

            <div className="absolute top-4 right-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="cursor-pointer p-2 rounded-full bg-white/80 dark:bg-neutral-700/80 hover:bg-white dark:hover:bg-neutral-700 transition-colors duration-300">
                    <Eye className="w-4 h-4" />
                </button>
            </div>

            <div className="absolute bottom-4 right-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <p className={cn("text-xs text-muted-foreground", post.published ? "text-green-500" : "text-yellow-500")}>
                    {post.published ? "Published" : "Draft"}
                </p>
            </div>
        </div >
    )
}