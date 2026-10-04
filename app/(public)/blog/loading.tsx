import { cn } from "@/lib/utils";

function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-black/5 dark:border-white/5 overflow-hidden bg-white/40 dark:bg-neutral-900/20 backdrop-blur-sm animate-pulse",
        className,
      )}
    >
      <div className="p-2 flex flex-col md:flex-row gap-4 h-full">
          <div className="w-full md:w-1/2 aspect-video md:aspect-auto md:min-h-55 rounded-xl bg-neutral-200 dark:bg-neutral-800 shrink-0" />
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
    <main className="mx-auto max-w-350 px-5 pb-32 pt-16 md:px-8 md:pt-20">
      <header className="max-w-4xl border-b border-black/10 pb-12 dark:border-white/10 md:pb-16">
        <div className="h-3 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
        <div className="mt-7 h-24 max-w-4xl animate-pulse rounded bg-neutral-200 dark:bg-neutral-800 md:h-36" />
        <div className="mt-8 h-12 max-w-2xl animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
      </header>

      <div className="grid grid-cols-1 gap-5 pt-12 md:grid-cols-2 md:pt-16">
        <SkeletonCard className="md:col-span-2" />
        <SkeletonCard className="md:col-span-1" />
        <SkeletonCard className="md:col-span-1" />
        <SkeletonCard className="md:col-span-1" />
      </div>
    </main>
  );
}
