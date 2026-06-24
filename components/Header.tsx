"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import Tooltip from "./ToolTip";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  UserCircle,
  Layout,
  BookMarked,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Home", href: "/", icon: Home, hideLabel: true },
  { label: "About", href: "/about", icon: UserCircle },
  { label: "Works", href: "/works", icon: Layout },
  { label: "Blog", href: "/blog", icon: BookMarked },
  { label: "Contact", href: "/contact", icon: Mail },
];

export default function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []); // necessary

  return (
    <>
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <nav
          className={cn(
            "flex items-center gap-1 px-2 py-2 rounded-2xl",
            "border border-black/10 dark:border-white/10",
            "bg-white/20 dark:bg-neutral-500/20 backdrop-blur-xl",
            "shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]",
            "transition-all duration-300",
          )}
        >
          {items.map((item, i) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <div key={item.href} className="flex items-center">
                {i === 1 && (
                  <div className="w-px h-4 bg-black/10 dark:bg-white/10 mx-1" />
                )}

                <Link
                  href={item.href}
                  className={`relative flex items-center justify-center h-10 rounded-xl text-sm font-medium transition-all
                  ${item.hideLabel ? "w-10" : "px-2.5 md:px-4 gap-2"}
                  ${isActive ? "text-black dark:text-white" : "text-black/70 dark:text-white/60 hover:text-black dark:hover:text-white"}`}
                  aria-label={item.label}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-white/80 dark:bg-stone-300/10 shadow-sm border border-white/20"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.3,
                      }}
                    />
                  )}

                  <Icon size={19} className="relative z-10" />
                  {!item.hideLabel && (
                    <span className="relative z-10 hidden md:inline">{item.label}</span>
                  )}
                </Link>
              </div>
            );
          })}

          <div className="w-px h-4 bg-black/10 dark:bg-white/10 mx-1" />

          <Tooltip
            content={
              theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
          >
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-10 w-10 rounded-xl flex items-center justify-center transition-all text-black/60 dark:text-white/60 hover:bg-white/40 dark:hover:bg-white/10"
            >
              {mounted && (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme}
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -5, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {theme === "dark" ? <Moon size={19} /> : <Sun size={19} />}
                  </motion.div>
                </AnimatePresence>
              )}
            </button>
          </Tooltip>
        </nav>
      </header>
    </>
  );
}