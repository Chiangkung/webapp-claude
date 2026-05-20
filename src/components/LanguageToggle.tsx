"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={lang === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
      className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/60 px-3 py-1.5 text-sm font-medium text-zinc-200 backdrop-blur transition hover:border-amber-400 hover:text-amber-300"
    >
      <Languages className="h-4 w-4" aria-hidden />
      <span className="tabular-nums">{lang === "th" ? "TH → EN" : "EN → TH"}</span>
    </button>
  );
}
