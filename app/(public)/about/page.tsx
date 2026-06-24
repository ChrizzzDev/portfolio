"use client";

import { ToolsGrid } from "@/components/ToolsGrid";
import { useState } from "react";
import { Terminal, BookOpen, Quote } from "lucide-react";

const phrases: { latin: string; meaning: string }[] = [
  { latin: "Mans et Manus", meaning: "Man and Hand" },
  { latin: "Vita brevis, ars longa", meaning: "Life is short, art is long" },
  { latin: "Per aspera ad astra", meaning: "Through hardships to the stars" },
  { latin: "Carpe diem", meaning: "Seize the day" },
  { latin: "In vino veritas", meaning: "In wine, there is truth" },
  { latin: "Amor fati", meaning: "Love of fate" },
  { latin: "Sapere aude", meaning: "Dare to know" },
  { latin: "Ad astra per aspera", meaning: "To the stars through hardships" },
  { latin: "Tempus fugit", meaning: "Time flies" },
  { latin: "Alea iacta est", meaning: "The die is cast" },
  { latin: "Ad fontes", meaning: "To the sources" },
];

const sysInfo = [
  { label: "Major", value: "Comp. Systems Eng." },
  { label: "Location", value: "Jalisco, MX" },
  { label: "Language", value: "Japanese (N5)" },
  { label: "Hobbies", value: "Photography, language study" },
] as const;

export default function About() {
  const [phrase, setPhrase] = useState(phrases[0]);

  const pickRandom = () => {
    setPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-10 space-y-14">
      {/* Terminal header */}
      <header className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
          <Terminal size={14} />
          <span>DIR://ROOT/ABOUT_NODE</span>
        </div>
        <div className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-bold">
          NODE_ID: SYS_01
        </div>
      </header>

      {/* Bio + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left column */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="text-sm font-mono text-blue-400 tracking-widest uppercase">
              Exploratio & Evolutio
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-black dark:text-white leading-tight">
              Building Systems,{" "}
              <span className="text-black/60 dark:text-zinc-400/80">
                Learning Languages.
              </span>
            </h3>
          </div>

          <div className="glass-card">
            <div className="text-black/70 dark:text-white/70 leading-relaxed space-y-6">
              <p>
                I&apos;m Hector, a student of{" "}
                <b>Computer Systems Engineering</b>. My main focus is software
                development and backend architecture. Living independently has
                pushed me to develop discipline and autonomy, both in my
                personal life and in the way I approach learning.
              </p>
              <p>
                My journey in programming is not just about writing code;
                it&apos;s a search for structures. This same curiosity is what
                drives me to study <b>Latin</b>, seeking the roots of Western
                logic.
              </p>
              <p>
                My long-term goal is to design systems that are not only
                functional, but understandable, maintainable, and built with
                intention.
              </p>
            </div>
          </div>

          {/* Pull quote */}
          <div className="flex gap-4 p-5 rounded-2xl border-l-2 border-blue-500/30 bg-blue-500/5 dark:bg-blue-500/5">
            <Quote size={16} className="text-blue-400 shrink-0 mt-1" />
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 italic leading-relaxed">
                &ldquo;My journey in programming is not just about writing code;
                it&rsquo;s a search for structures.&rdquo;
              </p>
              <p className="text-[10px] font-mono text-neutral-400 mt-2 uppercase tracking-wider">
                — Personal Manifesto
              </p>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          {/* System Info */}
          <div className="p-6 rounded-[24px] border border-black/5 dark:border-white/5 bg-white/40 dark:bg-neutral-900/20 backdrop-blur-2xl">
            <div className="flex items-center gap-2 pb-3 mb-5 border-b border-black/5 dark:border-white/5">
              <Terminal size={14} className="text-neutral-400" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
                SYS_INFO
              </span>
            </div>

            <div className="space-y-3.5 font-mono text-xs">
              {sysInfo.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4"
                >
                  <span className="text-neutral-400 uppercase tracking-wider text-[10px] shrink-0">
                    {label}
                  </span>
                  <span className="text-neutral-800 dark:text-neutral-200 font-semibold text-right">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Latin widget */}
          <button
            onClick={pickRandom}
            className="w-full p-6 rounded-[24px] border border-black/5 dark:border-white/5 bg-gradient-to-br from-blue-500/5 to-purple-500/10 dark:from-blue-500/10 dark:to-purple-500/10 backdrop-blur-2xl text-center space-y-2 cursor-pointer hover:from-blue-500/10 hover:to-purple-500/20 dark:hover:from-blue-500/20 dark:hover:to-purple-500/20 transition-all duration-300 group"
          >
            <BookOpen size={14} className="text-neutral-400 mx-auto" />
            <p className="text-lg font-bold text-neutral-900 dark:text-white font-serif italic">
              &ldquo;{phrase.latin}&rdquo;
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {phrase.meaning}
            </p>
            <p className="text-[9px] font-mono text-neutral-400/60 uppercase tracking-wider mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              Click for another
            </p>
          </button>
        </div>
      </div>

      {/* Ad Fontes */}
      <div className="space-y-5">
        <div className="flex items-center gap-2 border-b border-black/5 dark:border-white/10 pb-4">
          <BookOpen size={14} className="text-neutral-400" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
            AD_FONTES // Philosophy
          </span>
        </div>

        <div className="glass-card">
          <div className="text-black/70 dark:text-white/70 leading-relaxed space-y-6">
            <p>
              I tend to question systems by tracing them back to their origins.
              Whether learning a language, studying software architecture, or
              understanding a protocol, I prefer to explore the underlying logic
              instead of memorizing abstractions.
            </p>
            <p>
              This approach has shaped the way I learn and build: valuing strong
              foundations, deliberate practice, and clarity over speed.
            </p>
          </div>
        </div>
      </div>

      {/* Tools / Stack */}
      <div className="space-y-5">
        <div className="flex items-center gap-2 border-b border-black/5 dark:border-white/10 pb-4">
          <Terminal size={14} className="text-neutral-400" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
            SYSTEMS_AND_TOOLS
          </span>
        </div>

        <ToolsGrid />
      </div>
    </section>
  );
}
