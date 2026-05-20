"use client";

import { Sparkles, Clock, BookOpen } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";

export function IntroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="intro"
      className="scroll-mt-24 border-b border-zinc-800/80 pb-16 pt-8 lg:pt-16"
    >
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-sm text-amber-300">
        <Sparkles className="h-4 w-4" aria-hidden />
        <span>{t("คู่มือสำหรับมือใหม่ 100%", "100% beginner-friendly guide")}</span>
      </div>

      <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl">
        {t("เรียน ", "Learn ")}
        <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent">
          Claude Code
        </span>
        {t(" ตั้งแต่ศูนย์", " from zero")}
      </h1>

      <p className="mt-6 max-w-2xl text-pretty text-xl text-zinc-300">
        {t(
          "คู่มือสองภาษาสำหรับคนที่ไม่เคยเขียนโค้ดมาก่อน — เริ่มตั้งแต่ Claude Code คืออะไร ไปจนถึงวิธีทำงานจริงให้ได้ผล ประหยัดเวลาและ Token",
          "A bilingual guide for absolute beginners — from understanding what Claude Code is, to working with it effectively while saving time and tokens.",
        )}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#what-is-it"
          className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-amber-300"
        >
          {t("เริ่มอ่าน", "Start reading")} →
        </a>
        <a
          href="#installation"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-6 py-3 font-semibold text-zinc-200 transition hover:border-zinc-500 hover:text-zinc-50"
        >
          {t("ติดตั้งทันที", "Install now")}
        </a>
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Stat
          icon={<BookOpen className="h-5 w-5" />}
          label={t("จำนวนหัวข้อ", "Sections")}
          value="10"
        />
        <Stat
          icon={<Clock className="h-5 w-5" />}
          label={t("เวลาอ่าน", "Read time")}
          value={t("~30 นาที", "~30 min")}
        />
        <Stat
          icon={<Sparkles className="h-5 w-5" />}
          label={t("ระดับความรู้", "Prerequisites")}
          value={t("ไม่ต้องมี", "None")}
        />
      </dl>
    </section>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-4 backdrop-blur">
      <div className="mb-1 flex items-center gap-2 text-zinc-400">
        <span className="text-amber-300">{icon}</span>
        <dt className="text-sm">{label}</dt>
      </div>
      <dd className="text-2xl font-bold text-zinc-50">{value}</dd>
    </div>
  );
}
