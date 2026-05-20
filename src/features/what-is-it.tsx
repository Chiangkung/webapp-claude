"use client";

import { useLanguage } from "@/lib/i18n-context";
import { SectionCard } from "@/components/SectionCard";
import { Callout } from "@/components/Callout";

export function WhatIsItSection() {
  const { t } = useLanguage();

  return (
    <SectionCard
      id="what-is-it"
      index={1}
      badge={t("บทที่ 1", "Chapter 1")}
      title={t("Claude Code คืออะไร?", "What is Claude Code?")}
      subtitle={t(
        "ทำความเข้าใจในประโยคเดียว แล้วค่อยเจาะลึก",
        "Understand it in one sentence, then go deeper.",
      )}
    >
      <p>
        {t(
          "Claude Code คือ ",
          "Claude Code is ",
        )}
        <strong>
          {t(
            "ผู้ช่วยเขียนโค้ดอัจฉริยะที่ทำงานได้จริงในเครื่องคุณ",
            "an AI coding agent that works directly inside your computer",
          )}
        </strong>
        {t(
          " — อ่านไฟล์ของคุณ เขียนโค้ดใหม่ รันคำสั่ง ทดสอบ และ commit ลง Git ได้เหมือนเพื่อนร่วมงานคนหนึ่ง",
          " — it can read your files, write new code, run commands, run tests, and commit to Git, just like a junior developer pairing with you.",
        )}
      </p>

      <Callout tone="key" title={t("เปรียบเทียบให้เข้าใจง่าย", "An analogy to make it click")}>
        {t(
          "ChatGPT/Gemini คือ \"ที่ปรึกษา\" ที่ตอบคำถาม — คุณต้องเอาคำตอบไปทำต่อเอง. Claude Code คือ \"ลูกมือ\" ที่อ่านโค้ดของคุณจริง ๆ แก้จริง ๆ ทดสอบจริง ๆ บนเครื่องของคุณ.",
          'ChatGPT/Gemini is a "consultant" — it answers questions, but you do the work. Claude Code is an "apprentice" — it reads your real code, edits real files, and runs real tests on your machine.',
        )}
      </Callout>

      <h3>{t("Claude Code ไม่ใช่อะไร", "What Claude Code is NOT")}</h3>
      <ul>
        <li>
          {t(
            "❌ ไม่ใช่ ",
            "❌ It is not ",
          )}
          <strong>{t("เว็บแชต", "a chat website")}</strong>
          {t(" แบบ ChatGPT (แม้จะใช้ AI แบบเดียวกัน)", " like ChatGPT (even though it uses the same kind of AI).")}
        </li>
        <li>
          {t("❌ ไม่ใช่ ", "❌ It is not ")}
          <strong>{t("autocomplete", "an autocomplete")}</strong>
          {t(" ใน editor แบบ Cursor หรือ Copilot", " in your editor like Cursor or Copilot.")}
        </li>
        <li>
          {t("❌ ไม่ใช่ ", "❌ It is not ")}
          <strong>{t("ตัวสร้างเว็บอัตโนมัติ", "a no-code website builder")}</strong>
          {t(" — มันช่วยคุณ ", " — it helps you ")}
          <em>{t("เขียนจริง", "actually write")}</em>
          {t(" โค้ด", " code.")}
        </li>
      </ul>

      <h3>{t("ทำไมถึงต่างจาก AI ตัวอื่น?", "What makes it different?")}</h3>
      <p>
        {t(
          "Claude Code มี ",
          "Claude Code has ",
        )}
        <strong>{t("เครื่องมือ", "tools")}</strong>
        {t(
          " ที่ทำให้มันลงมือทำได้จริง: อ่านไฟล์, เขียนไฟล์, รัน terminal, ค้นหา, ใช้ git, เรียก agent ย่อย ฯลฯ — ไม่ใช่แค่ตอบเป็นข้อความ.",
          " that let it actually act: read files, write files, run terminal commands, search, use git, spawn sub-agents, and more — not just respond with text.",
        )}
      </p>
    </SectionCard>
  );
}
