"use client";

import { Monitor, Terminal, Globe, Code } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";
import { SectionCard } from "@/components/SectionCard";
import { Callout } from "@/components/Callout";

type Mode = {
  icon: typeof Monitor;
  nameTh: string;
  nameEn: string;
  forTh: string;
  forEn: string;
  prosTh: string[];
  prosEn: string[];
  consTh: string[];
  consEn: string[];
  recommended?: boolean;
};

const MODES: Mode[] = [
  {
    icon: Monitor,
    nameTh: "Desktop App",
    nameEn: "Desktop App",
    forTh: "เหมาะกับมือใหม่",
    forEn: "Best for beginners",
    prosTh: ["UI สวย อ่านง่าย", "เห็น diff แบบ side-by-side", "Plan mode แสดงภาพ"],
    prosEn: ["Clean visual UI", "Side-by-side diff view", "Visual plan mode"],
    consTh: ["กิน RAM มากกว่า terminal", "ปรับแต่งลึก ๆ ยากกว่า"],
    consEn: ["Uses more RAM than terminal", "Less hackable for power users"],
    recommended: true,
  },
  {
    icon: Code,
    nameTh: "IDE Extension",
    nameEn: "IDE Extension",
    forTh: "เหมาะกับคนเขียนโค้ดจริงจัง",
    forEn: "Best for serious development",
    prosTh: ["อยู่ใน editor ที่คุณใช้อยู่แล้ว", "เห็นไฟล์ + diff + terminal ในที่เดียว"],
    prosEn: ["Lives inside your editor", "See files + diff + terminal together"],
    consTh: ["ต้องมี VS Code หรือ JetBrains", "เริ่มมีของให้ตั้งค่าเยอะขึ้น"],
    consEn: ["Requires VS Code / JetBrains", "More to configure"],
  },
  {
    icon: Terminal,
    nameTh: "Terminal (CLI)",
    nameEn: "Terminal (CLI)",
    forTh: "เหมาะกับ automation + power users",
    forEn: "Best for automation + power users",
    prosTh: ["เร็ว เบา", "ใส่ใน CI/CD ได้", "เปิดหลาย session พร้อมกันได้"],
    prosEn: ["Fast and lightweight", "Works in CI/CD", "Multiple sessions in parallel"],
    consTh: ["หน้าตาไม่สวย ดู diff ยาก", "ต้องมี Node.js"],
    consEn: ["Plain text UI, harder to read diffs", "Requires Node.js"],
  },
  {
    icon: Globe,
    nameTh: "Web App",
    nameEn: "Web App",
    forTh: "เหมาะกับใช้นอกบ้าน / มือถือ",
    forEn: "Best for mobile / on-the-go",
    prosTh: ["ไม่ต้องติดตั้ง", "ใช้ได้ทุกอุปกรณ์ผ่านเบราว์เซอร์"],
    prosEn: ["Zero install", "Works from any browser"],
    consTh: ["เข้าถึงไฟล์ในเครื่องไม่ได้ตรง ๆ", "ฟีเจอร์น้อยกว่า"],
    consEn: ["Can't reach local files directly", "Fewer features"],
  },
];

export function WaysToUseSection() {
  const { t } = useLanguage();

  return (
    <SectionCard
      id="ways-to-use"
      index={3}
      badge={t("บทที่ 3", "Chapter 3")}
      title={t("4 รูปแบบการใช้งาน", "4 Ways to Use")}
      subtitle={t(
        "Desktop, IDE, Terminal, Web — เครื่องยนต์เดียวกัน หน้าตาต่างกัน",
        "Desktop, IDE, Terminal, Web — same engine, different interfaces.",
      )}
    >
      <Callout tone="key" title={t("สรุปสั้น", "TL;DR")}>
        {t(
          "ทั้ง 4 รูปแบบใช้ AI ตัวเดียวกัน อ่าน CLAUDE.md เดียวกัน ล็อกอินบัญชีเดียวกัน — เลือกตามสไตล์การทำงานของคุณได้เลย",
          "All 4 modes use the same AI, read the same CLAUDE.md, and share one login — pick whichever fits your workflow.",
        )}
      </Callout>

      <div className="not-prose grid gap-4 md:grid-cols-2">
        {MODES.map((mode) => (
          <div
            key={mode.nameEn}
            className={`rounded-2xl border p-5 ${
              mode.recommended
                ? "border-amber-400/40 bg-amber-400/5"
                : "border-zinc-800 bg-zinc-900/40"
            }`}
          >
            <div className="mb-3 flex items-start justify-between">
              <div className="flex items-center gap-2">
                <mode.icon className="h-5 w-5 text-amber-300" aria-hidden />
                <h4 className="text-lg font-semibold text-zinc-50">{t(mode.nameTh, mode.nameEn)}</h4>
              </div>
              {mode.recommended ? (
                <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-zinc-950">
                  ⭐ {t("แนะนำ", "Recommended")}
                </span>
              ) : null}
            </div>
            <p className="mb-4 text-sm text-zinc-400">{t(mode.forTh, mode.forEn)}</p>
            <div className="space-y-2 text-sm">
              <ul className="space-y-1 text-zinc-300">
                {(t(mode.prosTh.join("\n"), mode.prosEn.join("\n")) as string).split("\n").map((line, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-1 text-zinc-500">
                {(t(mode.consTh.join("\n"), mode.consEn.join("\n")) as string).split("\n").map((line, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-rose-400">✗</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <Callout tone="tip" title={t("คำแนะนำ", "Recommendation")}>
        {t(
          "มือใหม่: เริ่มด้วย Desktop App → พอชินเพิ่ม VS Code Extension → ตอนเริ่ม automation ค่อยใช้ Terminal",
          "Beginners: start with Desktop App → add VS Code Extension when comfortable → use Terminal when you start automating.",
        )}
      </Callout>
    </SectionCard>
  );
}
