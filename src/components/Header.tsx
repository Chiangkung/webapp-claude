"use client";

import { Code2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";
import { LanguageToggle } from "./LanguageToggle";

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#intro"
          className="flex items-center gap-2 text-base font-semibold text-zinc-100 transition hover:text-amber-300"
        >
          <span className="text-xl" aria-hidden>
            ✦
          </span>
          <span>{t("คู่มือ Claude Code", "Claude Code Guide")}</span>
        </a>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/60 p-2 text-zinc-300 transition hover:border-amber-400 hover:text-amber-300"
            aria-label="GitHub"
          >
            <Code2 className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </header>
  );
}
