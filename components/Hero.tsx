import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center min-h-[60vh] px-6 py-20">
      <div
        className={cn(
            "relative w-full max-w-5xl p-10 md:p-16 rounded-[32px]",
            "border border-black/5 dark:border-white/10",
            "bg-white/70 dark:bg-neutral-800/10",
            "backdrop-blur-3xl",
            "shadow-[0_16px_70px_-15px_rgba(0,0,0,0.3)]",
            "overflow-hidden"
        )}
      >
        <div className="relative z-10 flex flex-col gap-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-black dark:text-white leading-[0.95]">
            I am Hector Morett
          </h1>
          
          <div className="text-3xl md:text-5xl font-light tracking-tighter text-black/70 dark:text-white/80">
            <span className="inline-flex items-center bg-current/10 rounded-lg px-2 py-1 mr-2 group">
              <span className="relative inline-grid overflow-hidden">
                <span
                  className="col-start-1 row-start-1 mx-auto transition-all duration-300 cubic-bezier(0.4, 0, 0.2, 1)
                   group-hover:-translate-y-full group-hover:opacity-0"
                >
                  Software
                </span>

                <span
                  className="col-start-1 row-start-1 mx-auto opacity-0 translate-y-full
                   transition-all duration-300 cubic-bezier(0.4, 0, 0.2, 1)
                   group-hover:translate-y-0 group-hover:opacity-100"
                >
                  Backend
                </span>
              </span>
            </span>
            <span>engineer.</span>
          </div>
        </div>
        
        <div className="absolute -z-10 w-80 h-80 bg-blue-400/10 blur-[100px] rounded-full -top-20 -right-20" />
        <div className="absolute -z-10 w-80 h-80 bg-purple-400/10 blur-[100px] rounded-full -bottom-20 -left-20" />
      </div>
    </section>
  );
}