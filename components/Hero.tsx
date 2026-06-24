"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight, BookMarked, Sparkles } from "lucide-react";

const roles = ["software", "backend"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[75vh] flex items-center justify-center px-4 py-12">
      {/* Glow orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-120 h-120 rounded-full bg-blue-500/10 blur-[150px]"
          animate={{ scale: [1, 1.15, 1], rotate: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-120 h-120 rounded-full bg-purple-500/10 blur-[150px]"
          animate={{ scale: [1.15, 1, 1.15], rotate: [0, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Main glass card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "relative w-full max-w-5xl p-8 md:p-14 lg:p-16 rounded-[32px]",
          "border border-black/5 dark:border-white/10",
          "bg-white/60 dark:bg-neutral-900/30",
          "backdrop-blur-3xl",
          "shadow-[0_16px_70px_-15px_rgba(0,0,0,0.3)]",
          "overflow-hidden",
        )}
      >
        {/* Status */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="flex items-center gap-2.5 mb-8 md:mb-10"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ping opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-emerald-500/90">
            System Status: Active / Open for Collaborations
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-black dark:text-white leading-[0.88]"
        >
          Hector
          <br />
          Morett
        </motion.h1>

        {/* Role carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-wrap items-baseline gap-2 mt-4 md:mt-6 text-2xl md:text-4xl lg:text-5xl font-light tracking-tight"
        >
          <span className="text-black/70 dark:text-white/80">I build</span>
          <span className="inline-flex items-center bg-current/10 rounded-xl px-3 py-1 relative overflow-hidden min-w-[120px] justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="text-black dark:text-white font-semibold"
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="text-black/70 dark:text-white/80">systems.</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-6 md:mt-8 text-sm md:text-base text-black/60 dark:text-white/60 max-w-xl leading-relaxed"
        >
          Designing and building with intention — focused on backend
          architecture, clean systems, and strong foundations.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-wrap items-center gap-3 mt-8"
        >
          <Link
            href="/works"
            className="group h-11 px-6 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-black text-sm font-semibold flex items-center gap-2 transition-all hover:opacity-90 shadow-md"
          >
            <Sparkles size={14} />
            View my work
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>

          <Link
            href="/contact"
            className="group h-11 px-6 rounded-xl border border-black/10 dark:border-white/10 text-sm font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-2 transition-all hover:bg-black/5 dark:hover:bg-white/5"
          >
            Get in touch
          </Link>

          <Link
            href="/blog"
            className="group h-11 px-4 rounded-xl text-xs font-mono font-bold text-neutral-400 hover:text-neutral-900 dark:hover:text-white flex items-center gap-1.5 transition-all uppercase tracking-wider"
          >
            <BookMarked size={13} />
            Read the blog
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
