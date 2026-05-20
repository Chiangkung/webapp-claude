"use client";

import { useLanguage } from "@/lib/i18n-context";
import { SectionCard } from "@/components/SectionCard";
import { Callout } from "@/components/Callout";

type Tip = {
  saveTh: string;
  saveEn: string;
  titleTh: string;
  titleEn: string;
  bodyTh: string;
  bodyEn: string;
};

const TIPS: Tip[] = [
  {
    saveTh: "30-50%",
    saveEn: "30-50%",
    titleTh: "ใช้ /clear เมื่อขึ้นเรื่องใหม่",
    titleEn: "Use /clear when switching topics",
    bodyTh:
      "Claude จำทุกอย่างใน session — ถ้าคุยเรื่องเก่าไม่เกี่ยว ทุกข้อความใหม่ยังเสีย token สำหรับเรื่องเก่าด้วย. เรื่องใหม่ = /clear เสมอ.",
    bodyEn:
      "Claude remembers everything in a session — if old context isn't relevant, every new message still pays tokens for it. New topic = always /clear.",
  },
  {
    saveTh: "20-40%",
    saveEn: "20-40%",
    titleTh: "ใส่บริบทครบในประโยคแรก",
    titleEn: "Pack context into the first prompt",
    bodyTh:
      "บอกเป้าหมาย เทคโนโลยี ข้อจำกัด ทีเดียว → Claude ไม่ต้องถามกลับ. ถามตอบไป-มา 5 รอบเปลือง token กว่าใส่ครบในรอบเดียว.",
    bodyEn:
      "State goal + tech + constraints in one go → Claude won't have to ask back. Five rounds of clarifications cost more than one detailed prompt.",
  },
  {
    saveTh: "10-20%",
    saveEn: "10-20%",
    titleTh: "ใช้ CLAUDE.md เก็บกฎ",
    titleEn: "Use CLAUDE.md to store rules",
    bodyTh:
      "ถ้าต้องบอกซ้ำ ๆ ทุก session ว่า \"ใช้ภาษาไทย\" หรือ \"ห้าม async/await\" → ใส่ใน CLAUDE.md. โหลดทีเดียว ใช้ได้ตลอด.",
    bodyEn:
      'If you keep repeating "use Thai" or "avoid async/await" every session, put it in CLAUDE.md. Loaded once, used forever.',
  },
  {
    saveTh: "40-60%",
    saveEn: "40-60%",
    titleTh: "ไม่ให้ Claude อ่านไฟล์ทั้งโปรเจกต์",
    titleEn: "Don't let Claude read your whole project",
    bodyTh:
      "ระบุไฟล์เฉพาะที่เกี่ยวกับงาน → Claude ไม่ต้องเปิดไฟล์ที่ไม่เกี่ยวข้อง. \"แก้ไฟล์ src/auth/login.ts\" ดีกว่า \"แก้ระบบ login\"",
    bodyEn:
      'Specify exact files for the task → Claude won\'t open irrelevant ones. "Edit src/auth/login.ts" beats "fix the login system".',
  },
  {
    saveTh: "20-30%",
    saveEn: "20-30%",
    titleTh: "ขอให้ตอบสั้น",
    titleEn: "Ask for short answers",
    bodyTh:
      "บางครั้งคุณแค่อยากได้คำตอบเร็ว ๆ. บอกว่า \"ตอบสั้น ๆ พอ ไม่ต้องอธิบาย\" — Claude เสียค่า output token น้อยลง.",
    bodyEn:
      "Sometimes you just want a quick answer. Tell it \"short answer, skip the explanation\" — fewer output tokens.",
  },
  {
    saveTh: "30-50%",
    saveEn: "30-50%",
    titleTh: "แบ่งงานเป็นชิ้นเล็ก",
    titleEn: "Break work into small pieces",
    bodyTh:
      "งานใหญ่ใน session เดียว = context ใหญ่ = token เยอะ. แบ่งเป็น 3-5 session ย่อย = แต่ละ session โหลด context น้อย.",
    bodyEn:
      "Big task in one session = big context = many tokens. Split into 3-5 sub-sessions = each loads less context.",
  },
];

export function TokenSavingSection() {
  const { t } = useLanguage();

  return (
    <SectionCard
      id="token-saving"
      index={8}
      badge={t("บทที่ 8", "Chapter 8")}
      title={t("ประหยัด Token + เวลา", "Save Tokens + Time")}
      subtitle={t(
        "6 เคล็ดลับที่ลดค่าใช้จ่ายและทำงานเสร็จเร็วขึ้น",
        "6 techniques that cut cost and speed up work.",
      )}
    >
      <Callout tone="key" title={t("Token คืออะไร?", "What's a token?")}>
        {t(
          "Token = หน่วยที่ AI ใช้คิดเงิน. ภาษาอังกฤษประมาณ 1 คำ = 1-2 tokens. ทุกอย่างที่คุณส่งให้ Claude (รวมถึง history ก่อนหน้า) นับเป็น token. ยิ่งใช้น้อย ยิ่งประหยัด.",
          "A token = the unit AI uses to charge. About 1 English word = 1-2 tokens. Everything you send (including prior history) counts. Less = cheaper.",
        )}
      </Callout>

      <div className="not-prose space-y-3">
        {TIPS.map((tip, idx) => (
          <div
            key={tip.titleEn}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-amber-400/40"
          >
            <div className="mb-2 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800 text-sm font-bold text-zinc-300">
                {idx + 1}
              </span>
              <h4 className="flex-1 text-lg font-semibold text-zinc-50">
                {t(tip.titleTh, tip.titleEn)}
              </h4>
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                ↓ {t(tip.saveTh, tip.saveEn)}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-400">{t(tip.bodyTh, tip.bodyEn)}</p>
          </div>
        ))}
      </div>

      <h3>{t("กฎทอง 3 ข้อจำให้ได้", "3 golden rules to remember")}</h3>
      <ol>
        <li>
          <strong>{t("บริบทครบ → สั่งครั้งเดียวได้ของถูก", "Full context → one prompt gets it right")}</strong>
        </li>
        <li>
          <strong>{t("แบ่งเล็ก ทดสอบบ่อย → ผิดน้อย", "Small chunks + frequent tests → fewer mistakes")}</strong>
        </li>
        <li>
          <strong>
            {t("/clear เมื่อขึ้นเรื่องใหม่ → ประหยัดจริง", "/clear when switching topics → real savings")}
          </strong>
        </li>
      </ol>
    </SectionCard>
  );
}
