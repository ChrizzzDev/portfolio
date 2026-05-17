"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface TooltipProps {
  children: React.ReactNode;
  content: string;
  className?: string;
}

export default function Tooltip({
  children,
  content,
  className,
}: TooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative inline-flex items-center justify-center"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
    >
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={cn(
              "absolute bottom-full mb-2 z-50 pointer-events-none",
              "whitespace-nowrap rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-wide",
              "dark:border-white/10 dark:bg-neutral-900/80 dark:text-white dark:backdrop-blur-md",
              "border border-black/5 bg-white/90 text-neutral-800 shadow-sm backdrop-blur-md",
              className,
            )}
          >
            {content}

            <div
              className={cn(
                "absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 border-r border-b",
                "dark:border-white/10 dark:bg-neutral-900/80",
                "border-black/5 bg-white/90",
              )}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
