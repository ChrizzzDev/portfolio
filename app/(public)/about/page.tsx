"use client";

import { ToolsGrid } from "@/components/ToolsGrid";
import { useState } from "react";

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

export default function About() {
  const [phrase, setPhrase] = useState({
    latin: phrases[0].latin,
    meaning: phrases[0].meaning,
  });

  const pickRandom = () => {
    const randomIndex = Math.floor(Math.random() * phrases.length);
    setPhrase(phrases[randomIndex]);
  };

  return (
    <section className="max-w-6xl mx-auto py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-7 space-y-8">
        <div className="space-y-4">
          <h2 className="text-sm font-mono text-blue-400 tracking-widest uppercase">
            Exploratio & Evolutio
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-black dark:text-white leading-tight">
            Building Systems, <br />
            <span className="text-black/60 dark:text-zinc-400/80">
              Learning Languages.
            </span>
          </h3>
        </div>

        <div className="glass-card">
          <div className="text-black/70 dark:text-white/70 leading-relaxed space-y-6">
            <p>
              I&apos;m Hector, a student of <b>Computer Systems Engineering</b>.
              My main focus is software development and backend architecture.
              Living independently has pushed me to develop discipline and
              autonomy, both in my personal life and in the way I approach
              learning.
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

        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white leading-tight">
            Ad Fontes
          </h2>

          <div className="glass-card">
            <p className="text-black/70 dark:text-white/70 leading-relaxed">
              I tend to question systems by tracing them back to their origins.
              Whether learning a language, studying software architecture, or
              understanding a protocol, I prefer to explore the underlying logic
              instead of memorizing abstractions.
            </p>

            <p className="text-black/70 dark:text-white/70 leading-relaxed">
              This approach has shaped the way I learn and build: valuing strong
              foundations, deliberate practice, and clarity over speed.
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 top-24 space-y-6">
        <div className="p-8 rounded-[32px] border border-white/5 bg-white/30 dark:bg-neutral-800/10 backdrop-blur-2xl shadow-xl">
          <h4 className="text-lg font-medium mb-6">Current Focus</h4>
          <ul className="space-y-4 font-mono text-sm">
            <li className="current-focus-item">
              <span>Major</span>
              Comp. Systems Eng.
            </li>
            <li className="current-focus-item">
              <span>Location</span>
              Jalisco, MX
            </li>
            <li className="current-focus-item">
              <span>Language</span>
              Japanese (N5)
            </li>
            <li className="flex justify-between">
              <span className="opacity-50">Hobbies</span>
              Photography and language study.
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-[32px] border border-white/10 from-blue-500/10 to-purple-400/20 bg-linear-to-br backdrop-blur-md shadow-xl">
          <p className="italic text-center">
            <button
              onClick={pickRandom}
              className="text-white text-lg font-bold py-2 px-4 rounded inline-flex flex-col items-center gap-1"
            >
              &quot;{phrase.latin}&quot;
              <span className="text-sm text-black/30 dark:text-white/30">
                {phrase.meaning}
              </span>
            </button>
          </p>
        </div>
      </div>

      <div className="lg:col-span-12">
        <ToolsGrid />
      </div>
    </section>
  );
}
