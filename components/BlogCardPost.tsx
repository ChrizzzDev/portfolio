import { cn } from "@/lib/utils";

export default function BlogPostCard({ post }: { post: Post }) {
    return (
        <a
            key={post.title}
            href={post.href}
            className={cn(
                "group block rounded-[32px] border transition-all duration-300",
                "dark:border-white/10 dark:bg-neutral-500/10 dark:backdrop-blur-2xl",
                "border-black/5 bg-white/40 backdrop-blur-2xl shadow-sm hover:shadow-md",
                post.isLarge ? "md:col-span-4" : "md:col-span-2"
            )}
        >
            <div className={cn(
                "p-2 flex h-full",
                post.isLarge ? "flex-col md:flex-row" : "flex-col"
            )}>
                <div className={cn(
                    "overflow-hidden rounded-[24px]",
                    post.isLarge ? "md:w-1/2 w-full h-64 md:h-full" : "w-full h-48"
                )}>
                    <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>

                <div className={cn(
                    "p-4 flex flex-col justify-between",
                    post.isLarge ? "md:w-1/2" : "w-full"
                )}>
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex flex-wrap gap-2">
                                {post.stack.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-[10px] font-mono text-black/40 dark:text-white/30 border border-current px-2 py-0.5 rounded"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <span className="text-[10px] font-mono text-black/30 dark:text-white/20 italic">
                                {post.readingTime || "5 min"} read
                            </span>
                        </div>

                        <h3 className="text-xl font-bold mb-2 text-black/70 dark:text-white leading-tight">
                            {post.title}
                        </h3>

                        <p className="text-sm text-black/50 dark:text-white/50 leading-relaxed">
                            {post.description}
                        </p>
                    </div>
                </div>
            </div>
        </a>
    )
}

interface Post {
    title: string;
    description: string;
    href: string;
    stack: string[];
    image: string;
    isLarge: boolean;
    readingTime: string;
}