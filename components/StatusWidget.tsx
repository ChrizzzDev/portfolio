export default function StatusWidget() {
    return (
        <div className="flex items-center gap-3 mb-10 p-4 rounded-2xl border border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-md w-fit">
            <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </div>
            <p className="text-xs font-mono tracking-widest uppercase text-emerald-500/90">
                System Status: <span className="text-black/80 dark:text-white">Active / Open for Collabs</span>
            </p>
        </div>
    );
}