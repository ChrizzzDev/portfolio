import { cn } from "@/lib/utils";
import { works } from "@/lib/works";
import { ArrowUpRight, Folder, Github, Globe, Terminal } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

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

function getColSpan(accent: string) {
  const match = accent.match(/col-span-(\d+)/);
  if (match) return `md:col-span-${match[1]}`;
  return "md:col-span-1";
}

function cleanGradient(accent: string) {
  return accent.replace(/col-span-\d+\s*/g, "");
}

function ProjectIcon({ to }: { to?: string }) {
  switch (to) {
    case "github":
      return <Github size={16} />;
    case "website":
      return <Globe size={16} />;
    default:
      return <Folder size={16} />;
  }
}

export default function Works() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10 space-y-8">
      <header className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
          <Terminal size={14} />
          <span>DIR://ROOT/PROJECT_INDEX</span>
        </div>
        <div className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-bold">
          Active_Nodes: [ {works.length} ]
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {works.map((work) => {
          const isWIP = work.name === "Work In Progress";
          const isExternal =
            work.link?.href && !work.link.href.startsWith("/");

          return (
            <div
              key={work.name}
              className={cn(
                "group relative rounded-[24px] border transition-all duration-300 overflow-hidden flex flex-col",
                "bg-white/40 dark:bg-neutral-900/20 backdrop-blur-sm",
                getColSpan(work.accent),
                isWIP
                  ? "border-dashed border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20"
                  : "border-black/5 dark:border-white/5 hover:border-black/10 dark:hover:border-white/10 hover:bg-white/60 dark:hover:bg-neutral-900/40",
              )}
            >
              {!isWIP && (
                <div
                  className={cn("h-5 w-full shrink-0", cleanGradient(work.accent))}
                />
              )}

              {work.image && (
                <div className="relative w-full aspect-video shrink-0 overflow-hidden">
                  <Image
                    src={work.image}
                    alt={work.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className={cn(
                      "font-bold text-neutral-900 dark:text-white",
                      isWIP ? "text-lg text-neutral-400" : "text-xl",
                    )}
                  >
                    {work.name}
                  </h3>
                  {!isWIP && (
                    <div className="shrink-0 p-2 rounded-xl bg-black/5 dark:bg-white/5 text-neutral-400">
                      <ProjectIcon to={work.link?.to} />
                    </div>
                  )}
                </div>

                {/* Roles */}
                {work.roles && work.roles.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {work.roles.map((role) => (
                      <span
                        key={role}
                        className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5 font-mono text-[10px] font-medium text-neutral-500 dark:text-neutral-400"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                )}

                {/* Description */}
                <p
                  className={cn(
                    "text-sm leading-relaxed flex-1",
                    isWIP
                      ? "text-neutral-400 dark:text-neutral-500 italic"
                      : "text-neutral-600 dark:text-neutral-400",
                  )}
                >
                  {work.description}
                </p>

                {/* Stack tags */}
                {work.stack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2 mt-auto">
                    {work.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 font-mono text-[10px] text-neutral-500 dark:text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action */}
                {work.link ? (
                  <Link
                    href={work.link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-500 hover:text-blue-400 transition-colors group/link mt-2"
                  >
                    View Project
                    <ArrowUpRight
                      size={12}
                      className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400/60 mt-2">
                    Coming soon
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
