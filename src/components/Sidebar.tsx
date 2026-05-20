"use client";

/**
 * Sticky sidebar navigation. Highlights the section currently in view.
 * Uses IntersectionObserver — no scroll math, browser does the work.
 */

import { useEffect, useState } from "react";
import {
  Sparkles,
  HelpCircle,
  Wrench,
  LayoutGrid,
  Download,
  Footprints,
  Zap,
  GitBranch,
  Coins,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";
import { SECTIONS } from "@/lib/sections";

const ICONS: Record<string, LucideIcon> = {
  Sparkles,
  HelpCircle,
  Wrench,
  LayoutGrid,
  Download,
  Footprints,
  Zap,
  GitBranch,
  Coins,
  GraduationCap,
};

export function Sidebar() {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState<string>(SECTIONS[0]!.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the first entry currently intersecting near the top.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      // -40% bottom means: trigger when section's top reaches ~upper third of viewport.
      { rootMargin: "-20% 0px -40% 0px", threshold: 0 },
    );

    for (const section of SECTIONS) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="sticky top-24 hidden w-64 shrink-0 self-start lg:block"
    >
      <ol className="space-y-1 text-sm">
        {SECTIONS.map((section, idx) => {
          const Icon = ICONS[section.iconName] ?? Sparkles;
          const isActive = section.id === activeId;
          const label = lang === "th" ? section.titleTh : section.titleEn;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2 transition ${
                  isActive
                    ? "bg-amber-400/10 text-amber-300"
                    : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-100"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${
                    isActive
                      ? "bg-amber-400/20 text-amber-300"
                      : "bg-zinc-800 text-zinc-500 group-hover:text-zinc-300"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                <span className="truncate">{label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
