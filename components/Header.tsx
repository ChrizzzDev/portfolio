"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { label: "About", href: "/about" },
  { label: "Works", href: "/works" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/65 backdrop-blur-xl dark:border-white/10 dark:bg-neutral-950/65">
      <div className="mx-auto flex h-18 max-w-350 items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="ttomer home">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-black/15 font-mono text-[11px] font-bold tracking-[-0.08em] text-neutral-950 transition-colors group-hover:border-black/40 dark:border-white/20 dark:text-white dark:group-hover:border-white/50">
            tm
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-sm font-semibold tracking-tight text-neutral-950 dark:text-white">
              Hector Morett
            </span>
            <span className="block truncate font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-500">
              Software engineer
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {items.map((item) => {
            const isActive = pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative py-2 text-xs font-medium transition-colors",
                  isActive
                    ? "text-neutral-950 dark:text-white"
                    : "text-neutral-500 hover:text-neutral-950 dark:text-neutral-500 dark:hover:text-white",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-px h-px origin-left bg-current transition-transform duration-300",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 lg:flex">
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Available for select projects
          </span>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="inline-flex size-9 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition-colors hover:border-black/30 hover:text-neutral-950 dark:border-white/10 dark:text-neutral-400 dark:hover:border-white/30 dark:hover:text-white"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {mounted && (
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? "dark" : "light"}
                  initial={reduceMotion ? false : { rotate: -30, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={reduceMotion ? undefined : { rotate: 30, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {isDark ? <Moon size={15} strokeWidth={1.8} /> : <Sun size={15} strokeWidth={1.8} />}
                </motion.span>
              </AnimatePresence>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-black/10 text-neutral-700 transition-colors hover:border-black/30 hover:text-neutral-950 dark:border-white/10 dark:text-neutral-300 dark:hover:border-white/30 dark:hover:text-white md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <X size={17} strokeWidth={1.8} /> : <Menu size={17} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-black/10 px-5 dark:border-white/10 md:hidden"
          >
            <div className="mx-auto grid max-w-350 gap-1 py-3">
              {items.map((item) => {
                const isActive = pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-3 text-sm transition-colors",
                      isActive
                        ? "bg-black/5 text-neutral-950 dark:bg-white/10 dark:text-white"
                        : "text-neutral-600 hover:bg-black/5 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-white/5 dark:hover:text-white",
                    )}
                  >
                    {item.label}
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}