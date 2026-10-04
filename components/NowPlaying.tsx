"use client";

import { Music } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function NowPlaying() {
  const [data, setData] = useState<TrackData | null>(null);
  const pathname = usePathname();

  const isHidden = ["/blog", "/contact"].some((path) =>
    pathname.startsWith(path),
  );

  useEffect(() => {
    if (isHidden) return;

    const controller = new AbortController();

    fetch("/api/now-playing", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Now playing request failed");
        return res.json();
      })
      .then(setData)
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setData(null);
      });

    return () => controller.abort();
  }, [isHidden]);

  return (
    <AnimatePresence mode="wait">
      {!isHidden && (
        <motion.div
          className="fixed bottom-8 right-8 z-50 flex items-center gap-4 p-3 rounded-2xl border border-white/10 bg-white/5 dark:bg-neutral-400/10 backdrop-blur-2xl shadow-2xl animate-fade-in-up motion-reduce:animate-none"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{
            opacity: 0,
            y: 40,
            scale: 0.9,
            transition: { duration: 0.2, ease: "easeIn" },
          }}
        >
          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-linear-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
            {data?.image ? (
              <Image
                loading="lazy"
                src={data.image}
                alt={`${data.artist} - ${data.title}`}
                width={48}
                height={48}
                placeholder="empty"
              />
            ) : (
              <Music className="w-5 h-5 text-blue-400/80" />
            )}
          </div>

          <div className="flex flex-col pr-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-mono mb-1">
              {data?.isPlaying ? "Now Playing" : "Last Played"}
            </span>
            <h4 className="text-sm font-semibold text-black dark:text-white leading-none mb-1">
              {(data?.title.length as number) > 20
                ? `${data?.title.slice(0, 17)}...`
                : data?.title || "Not Playing"}
            </h4>
            <p className="text-xs text-black/50 dark:text-white/40 font-mono">
              {data?.artist}
            </p>
          </div>

          <div className="flex items-end gap-0.5 h-3 mb-1">
            {[0.6, 0.8, 0.4].map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: ["20%", "100%", "20%"] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                className="w-0.75 bg-blue-400/60 rounded-full"
                style={{ willChange: "height" }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type TrackData = {
  title: string;
  artist: string;
  image: string;
  isPlaying: boolean;
};
