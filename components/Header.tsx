"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import {
  Home,
  UserCircle,
  Layout,
  BookMarked,
  Mail,
  Moon,
  Sun
} from "lucide-react";

const items = [
  { label: "", href: "/", icon: Home },
  { label: "About", href: "/about", icon: UserCircle },
  { label: "Works", href: "/works", icon: Layout },
  { label: "Blog", href: "/blog", icon: BookMarked },
  { label: "Contact", href: "/contact", icon: Mail },
];

export default function Header() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState({ width: 0, x: 0 });
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const index = items.findIndex(item =>
      item.href === "/"
        ? pathname === "/"
        : pathname.startsWith(item.href)
    );

    const el = itemRefs.current[index];
    const container = containerRef.current;

    if (!el || !container) return;

    const elRect = el.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    setPillStyle({
      width: elRect.width,
      x: elRect.left - containerRect.left,
    });
  }, [pathname]);

  return (
    <header className="w-lg shadow-lg shadow-black/40 h-12 border border-white/20 px-2 flex items-center justify-center left-1/2 -translate-x-1/2 top-3 fixed bg-[#D9D9D9] dark:bg-black backdrop-blur-md supports-backdrop-filter:bg-black/10 z-50">
      <nav
        ref={containerRef}
        className="relative flex items-center gap-1"
      >
        {/* Pill */}
        <span
          className="absolute top-1/2 left-0 h-9 rounded-full dark:bg-white/10 bg-black/10 transition-all duration-300 ease-out -z-10"
          style={{
            width: pillStyle.width,
            transform: `translateX(${pillStyle.x}px) translateY(-50%)`,
          }}
        />

        {items.map((item, i) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <div key={item.href} className="flex items-center">
              {/* Divider after Home (before the rest) */}
              {i === 1 && <div className="w-px h-4 dark:bg-white/20 bg-black mr-1" />}

              <Link
                href={item.href}
                ref={el => {
                  itemRefs.current[i] = el;
                }}
                className={`relative z-10 flex items-center justify-center h-9 rounded-full text-sm transition-colors ${item.label ? "px-3 gap-2" : "w-9"
                  } ${isActive ? "dark:text-white text-black" : "dark:text-white/60 dark:hover:text-white text-black/60 hover:text-black"}`}
              >
                <Icon size={20} />
                {item.label && <span>{item.label}</span>}
              </Link>
            </div>
          );
        })}

        {/* Divider before Theme Toggle */}
        <div className="w-px h-4 dark:bg-white/20 bg-black" />

        <Button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          variant="ghost"
          className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-white/10 transition text-white/60 hover:text-white"
        >
          {mounted && (theme === "dark" ? <Moon className="h-5" color="white" /> : <Sun className="h-5" color="black" />)}
        </Button>
      </nav>
    </header>

  );
}
