import { motion } from "framer-motion";
import { BookOpen, Boxes, Database, Gamepad2, Layers3 } from "lucide-react";
// import { useState } from "react";

const tools = [
  {
    title: "Backend & Core",
    description:
      "Systems, APIs and application architecture focused on clarity and scalability.",
    items: ["Node.js", "Bun", "TypeScript", "Java"],
    icon: Boxes,
    className: "md:col-span-3 md:row-span-2 min-h-[340px]",
    accent: "from-blue-500/20 via-cyan-500/5 to-transparent",
  },
  {
    title: "Frontend",
    description:
      "Interfaces built with simplicity, rhythm and responsiveness in mind.",
    items: ["React", "Next.js", "SvelteKit", "Tailwind CSS"],
    icon: Layers3,
    className: "md:col-span-3 min-h-[160px]",
    accent: "from-white/10 via-white/5 to-transparent",
  },
  {
    title: "Database & Cloud",
    description: "Data modeling, persistence and deployment workflows.",
    items: ["MySQL", "Drizzle ORM", "Oracle Cloud"],
    icon: Database,
    className: "md:col-span-3 min-h-[180px]",
    accent: "from-emerald-500/15 via-transparent to-transparent",
  },
  {
    title: "Game Development",
    description: "Interactive systems and gameplay experimentation.",
    items: ["Unity", "C#"],
    icon: Gamepad2,
    className: "md:col-span-2 min-h-[180px]",
    accent: "from-violet-500/15 via-transparent to-transparent",
  },
  {
    title: "Learning Philosophy",
    description:
      "Strong foundations over rapid consumption. Understanding before speed.",
    items: ["Ad Fontes", "Sapere Aude"],
    icon: BookOpen,
    className: "md:col-span-4 min-h-[180px]",
    accent: "from-amber-500/10 via-transparent to-transparent",
  },
];

export const ToolsGrid = () => {
  // const [finishedTools, setFinishedTools] = useState<Record<string, boolean>>({});

  return (
    <section className="mt-20 space-y-8">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400 font-mono">
          Systems & Tools
        </p>

        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-white">
          A structured approach to building.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 auto-rows-auto gap-4">
        {tools.map((tool, index) => {
          const Icon = tool.icon;

          return (
            <motion.article
              key={tool.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: "easeInOut",
              }}
              style={{ willChange: "transform, opacity" }}
              className={`
                group
                relative
                backdrop-blur-2xl
                overflow-hidden
                rounded-[32px]
                border border-white/10
                bg-white/30
                dark:bg-neutral-500/5
                p-7
                transition-all duration-500
                hover:border-white/20
                hover:-translate-y-1
                shadow-lg
                hover:shadow-xl
                ${tool.className}
              `}
            >
              <div
                className={`
                  absolute inset-0
                  bg-linear-to-br
                  ${tool.accent}
                  opacity-80
                `}
              />

              <div className="relative h-full flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>

                    <p className="text-xs uppercase tracking-[0.25em] font-mono text-blue-400/90">
                      {tool.title}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-black/60 dark:text-white/60 max-w-md">
                    {tool.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-8">
                  {tool.items.map((item) => (
                    <span
                      key={item}
                      className="
                        px-3 py-1.5
                        rounded-full
                        text-xs
                        border border-white/10
                        bg-white/30
                        dark:bg-white/5
                        text-black/70
                        dark:text-white/70
                        backdrop-blur-md
                        transition-colors
                        group-hover:text-black
                        dark:group-hover:text-white
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
