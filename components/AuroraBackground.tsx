"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";

export default function AuroraBackground() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "fixed inset-0 -z-10 overflow-hidden pointer-events-none",
        isDark ? "*:opacity-20" : "*:opacity-40",
      )}
      style={{ willChange: "transform, opacity" }}
    >
      <motion.div
        className="absolute w-150 h-150 rounded-full bg-blue-500/20 blur-[120px]"
        initial={{ x: "-10%", y: "-10%" }}
        animate={{
          x: ["-10%", "10%", "-10%"],
          y: ["-10%", "5%", "-10%"],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
          delay: Math.random() * 10,
        }}
        style={{ top: "10%", left: "5%" }}
      />

      <motion.div
        className="absolute w-125 h-125 rounded-full bg-purple-600/15 blur-[120px]"
        initial={{ x: "20%", y: "20%" }}
        animate={{
          x: ["20%", "-5%", "20%"],
          y: ["20%", "40%", "20%"],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
          delay: Math.random() * 10,
        }}
        style={{ bottom: "10%", right: "15%" }}
      />

      <motion.div
        className="absolute w-100 h-100 rounded-full bg-amber-400/20 blur-[100px]"
        animate={{
          opacity: [0.4, 0.7, 0.4],
          x: ["0%", "15%", "0%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: Math.random() * 10,
        }}
        style={{ bottom: "20%", left: "25%" }}
      />

      <motion.div
        className="absolute w-175 h-175 rounded-full bg-indigo-500/10 blur-[140px]"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: "linear",
          delay: Math.random() * 10,
        }}
        style={{ top: "-10%", left: "30%" }}
      />

      <motion.div
        className="absolute w-120 h-120 rounded-full bg-fuchsia-300/40 blur-[140px]"
        animate={{
          x: ["5%", "-10%", "5%"],
          y: ["5%", "-10%", "5%"],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
          delay: Math.random() * 10,
        }}
        style={{ top: "-10%", right: "5%" }}
      />
    </div>
  );
}
