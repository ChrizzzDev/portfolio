'use client';

import Hero from "@/components/Hero";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <div className="-space-y-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <Hero />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="grid grid-cols-2 items-center gap-6 max-w-2xl mx-auto"
      >
        <Link
          href="/works"
          className="cta-button"
        >
          View my work
        </Link>
        <Link
          href="/contact"
          className="cta-button"
        >
          Contact me
        </Link>
      </motion.div>
    </div>
  );
}