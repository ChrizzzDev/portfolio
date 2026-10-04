"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import LiquidChrome from "./LiquidChrome";

const roles = ["software", "backend"];
const heroChromeColor: [number, number, number] = [0.12, 0.14, 0.16];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!roleRef.current) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      gsap.fromTo(
        roleRef.current,
        { y: reduceMotion ? 0 : 10, opacity: reduceMotion ? 1 : 0 },
        { y: 0, opacity: 1, duration: reduceMotion ? 0 : 0.35, ease: "power3.out" },
      );
    }, roleRef);

    return () => context.revert();
  }, [roleIndex]);

  useEffect(() => {
    if (!heroRef.current) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: reduceMotion ? 0 : 28,
        duration: reduceMotion ? 0 : 0.8,
        stagger: reduceMotion ? 0 : 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);

    return () => context.revert();
  }, []);



  return (
    <section
      ref={heroRef}
      className="relative mx-auto grid min-h-[calc(100dvh-72px)] max-w-350 grid-cols-1 items-center gap-14 px-5 py-20 md:grid-cols-[minmax(0,1.12fr)_minmax(320px,0.88fr)] md:gap-16 md:px-8 md:py-24 lg:gap-24"
    >
      <div className="relative z-10 max-w-3xl">
        <p
          data-hero-reveal
          className="mb-7 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400"
        >
          // software engineer
        </p>

        <h1
          data-hero-reveal
          className="max-w-5xl text-6xl font-semibold leading-[0.88] tracking-[-0.075em] text-neutral-950 sm:text-7xl md:text-8xl lg:text-[8.5rem] dark:text-white"
        >
          Hector Morett
        </h1>

        <div
          data-hero-reveal
          className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-2xl font-light tracking-[-0.04em] text-neutral-600 sm:text-3xl md:mt-10 md:text-4xl dark:text-neutral-300"
        >
          <span>I build</span>
          <span className="font-medium text-neutral-950 dark:text-white">
            <span ref={roleRef} className="inline-block">
              {roles[roleIndex]}
            </span>{" "}
            systems.
          </span>
        </div>

        <p
          data-hero-reveal
          className="mt-7 max-w-xl text-sm leading-7 text-neutral-500 dark:text-neutral-400 md:text-base"
        >
          I design durable backend architecture and focused digital products with
          clean systems underneath.
        </p>

        <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-5">
          <Link
            href="/works"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:translate-y-px dark:bg-white dark:text-neutral-950"
          >
            View work
            <ArrowUpRight size={15} strokeWidth={1.8} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/contact"
            className="group inline-flex h-12 items-center gap-2 border-b border-neutral-400 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-600 dark:text-neutral-300 dark:hover:border-white dark:hover:text-white"
          >
            Start a conversation
            <ArrowUpRight size={15} strokeWidth={1.8} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      <div
        data-hero-reveal
        className="relative isolate min-h-97.5 overflow-hidden border border-black/15 bg-neutral-950 shadow-[0_24px_80px_-35px_rgba(0,0,0,0.7)] dark:border-white/15 md:min-h-130"
        aria-label="Interactive liquid chrome visual"
      >
        <LiquidChrome
          className="absolute inset-0"
          baseColor={heroChromeColor}
          speed={0.16}
          amplitude={0.2}
          frequencyX={2.5}
          frequencyY={3.5}
          interactive
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(5,7,10,0.82)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-7">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
              Current focus
            </p>
            <p className="mt-2 max-w-68 text-sm leading-6 text-white/90">
              Backend architecture, clean systems, strong foundations.
            </p>
          </div>
          <span className="font-mono text-[10px] text-white/40">01</span>
        </div>
      </div>
    </section>
  );
}
