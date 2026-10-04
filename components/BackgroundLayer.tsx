"use client";

import dynamic from "next/dynamic";

const PatternWaves = dynamic(() => import("./PatternWaves"), {
  ssr: false,
});

export default function BackgroundLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden invert opacity-85 dark:opacity-25 dark:invert-0"
    >
      <PatternWaves interactive={false} />
    </div>
  );
}
