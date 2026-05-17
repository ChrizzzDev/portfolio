"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  Cog,
  KeyRound,
  LayoutDashboard,
  Laptop,
  Newspaper,
  PenBox,
  Image as Img,
} from "lucide-react";

export default function AdminSidebar() {
  const pathname = usePathname();

  const menuGroups = [
    {
      title: "Content",
      items: [
        { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { label: "Posts", href: "/admin/posts", icon: Newspaper },
        { label: "New Post", href: "/admin/posts/new", icon: PenBox },
      ],
    },
    {
      title: "System",
      items: [
        { label: "Settings", href: "/admin/security", icon: Cog },
        { label: "Passkeys", href: "/admin/security#passkeys", icon: KeyRound },
        { label: "Sessions", href: "/admin/security#sessions", icon: Laptop },
      ],
    },
    {
      title: "Gallery",
      items: [{ label: "Media", href: "/admin/media", icon: Img }],
    },
  ];

  return (
    <aside
      className={cn(
        "w-full shrink-0 p-6 flex flex-col justify-between border-b border-black/10 bg-white/40 backdrop-blur-md",
        "lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r lg:bg-transparent",
        "dark:border-white/10 dark:bg-neutral-900/10",
      )}
    >
      <div className="space-y-8">
        <div className="flex items-center gap-2 px-3 py-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-neutral-400">
            Terminal Core
          </span>
        </div>

        <nav aria-label="Admin primary navigation" className="space-y-6">
          {menuGroups.map((group) => (
            <div key={group.title} className="space-y-2">
              <span className="text-[10px] font-mono font-bold tracking-wider text-neutral-400 uppercase px-3 block">
                {group.title}
              </span>

              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname.startsWith(item.href.split("#")[0]);

                  return (
                    <li key={item.label}>
                      <Link
                        prefetch={false}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 h-10 rounded-xl text-sm font-medium transition-all duration-200",
                          isActive
                            ? "bg-black/5 dark:bg-white/10 text-black dark:text-white font-semibold"
                            : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-black/2 dark:hover:bg-white/5",
                        )}
                      >
                        <Icon
                          size={16}
                          className={cn(
                            "transition-colors",
                            isActive
                              ? "text-blue-500 dark:text-blue-400"
                              : "text-neutral-400",
                          )}
                        />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="hidden lg:block pt-4 border-t border-black/5 dark:border-white/5 px-3 font-mono text-[9px] text-neutral-400/60">
        VERSION 3.0.1 // ENVIRONMENT: PROD
      </div>
    </aside>
  );
}
