import { cn } from "@/lib/utils";
import { Folder } from "lucide-react";

function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-black/5 dark:border-white/5 overflow-hidden bg-white/40 dark:bg-neutral-900/20 backdrop-blur-sm animate-pulse",
        className,
      )}
    >
      <div className="p-2 flex flex-col md:flex-row gap-4 h-full">
        <div className="w-full md:w-1/2 aspect-video md:aspect-auto md:min-h-[13.75rem] rounded-xl bg-neutral-200 dark:bg-neutral-800 shrink-0" />
        <div className="p-2 flex flex-col flex-1 gap-3">
          <div className="flex items-center justify-between gap-4">
            <div className="h-3 w-20 rounded bg-neutral-200 dark:bg-neutral-800" />
            <div className="h-3 w-16 rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
          <div className="space-y-2">
            <div className="h-5 w-3/4 rounded bg-neutral-200 dark:bg-neutral-800" />
            <div className="h-5 w-1/2 rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
          <div className="space-y-1.5">
            <div className="h-3 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
            <div className="h-3 w-5/6 rounded bg-neutral-200 dark:bg-neutral-800" />
            <div className="h-3 w-2/3 rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
          <div className="mt-auto pt-4 border-t border-black/5 dark:border-white/5">
            <div className="h-3 w-24 rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlogLoading() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10 space-y-8">
      <header className="block md:flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-neutral-400 dark:text-neutral-500">
          <Folder size={14} />
          <span>DIR://ROOT/PUBLIC_INDEX_BLOG</span>
        </div>
        <div className="mt-2 md:mt-0 font-mono text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-bold">
          <div className="h-3 w-24 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-5 grid-flow-row-dense">
        <SkeletonCard className="md:col-span-4" />
        <SkeletonCard className="md:col-span-2" />
        <SkeletonCard className="md:col-span-2" />
        <SkeletonCard className="md:col-span-2" />
        <SkeletonCard className="md:col-span-2" />
      </div>
    </section>
  );
}
