import { cn } from "@/lib/utils";
import { works } from "@/lib/works";
import { ExternalLink } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Works",
  description:
    "A showcase of my software development projects, technical architecture, and open-source contributions.",
  keywords: [
    "Full Stack Projects",
    "React Portfolio",
    "Next.js Applications",
    "Software Engineering",
  ],
};

export default function Works() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 max-w-7xl mx-auto p-6">
        {works.map((work) => (
          <div
            key={work.name}
            className={cn(
              "rounded-[32px] border border-black/5 dark:border-white/10 backdrop-blur-sm p-8",
              work.accent,
              "hover:scale-105 shadow-lg dark:shadow-purple-500/3 hover:shadow-2xl transition-all duration-300",
            )}
          >
            <span className="text-blue-400 text-xs font-mono mb-2 block">
              {work.stack.join(" • ")}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400 mb-2 -mt-2 block">
              {work.roles?.join(", ")}
            </span>
            <h3 className="text-2xl font-bold mb-4">{work.name}</h3>
            <p className="text-black/60 dark:text-white/60 mb-6">
              {work.description}
            </p>
            <div className="absolute w-full flex justify-end bottom-5 px-16 ">
              {work.link && (
                <a
                  href={work.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline flex"
                >
                  View Project{" "}
                  <span className="inline-block ml-2 my-auto">
                    <ExternalLink size={18} />
                  </span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
