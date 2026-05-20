"use client";

import { useLanguage } from "@/lib/i18n-context";
import { SectionCard } from "@/components/SectionCard";
import { Callout } from "@/components/Callout";
import { CodeBlock } from "@/components/CodeBlock";

export function InstallationSection() {
  const { t } = useLanguage();

  return (
    <SectionCard
      id="installation"
      index={4}
      badge={t("บทที่ 4", "Chapter 4")}
      title={t("ติดตั้ง Claude Code", "Install Claude Code")}
      subtitle={t(
        "เลือกวิธีที่ตรงกับสไตล์คุณ — ทุกวิธีติดตั้งฟรี",
        "Pick the method that fits your style — all installs are free.",
      )}
    >
      <h3>{t("ก่อนเริ่ม — เตรียมตัวให้พร้อม", "Before you start — checklist")}</h3>
      <ul>
        <li>
          <strong>{t("บัญชี Anthropic", "Anthropic account")}</strong>
          {t(" — สมัครฟรีที่ ", " — sign up free at ")}
          <a href="https://claude.ai" target="_blank" rel="noreferrer">
            claude.ai
          </a>
        </li>
        <li>
          <strong>{t("คอมพิวเตอร์", "A computer")}</strong>
          {t(" — Mac, Windows, หรือ Linux ก็ได้", " — Mac, Windows, or Linux all work.")}
        </li>
        <li>
          <strong>{t("Subscription หรือ API key", "Subscription or API key")}</strong>
          {t(
            " — แนะนำ subscription รายเดือนสำหรับใช้ส่วนตัว (ราคาเริ่ม $20/เดือน)",
            " — recommended: monthly subscription for personal use (starts at $20/mo).",
          )}
        </li>
      </ul>

      <h3>{t("วิธีที่ 1: Desktop App", "Option 1: Desktop App")}</h3>
      <p>
        {t(
          "เหมาะกับมือใหม่. ดาวน์โหลดจาก ",
          "Best for beginners. Download from ",
        )}
        <a href="https://claude.com/download" target="_blank" rel="noreferrer">
          claude.com/download
        </a>
        {t(
          " → ติดตั้งเหมือนแอปทั่วไป → ล็อกอิน → ใช้ได้เลย",
          " → install like any app → sign in → ready to go.",
        )}
      </p>

      <h3>{t("วิธีที่ 2: Terminal (npm)", "Option 2: Terminal (npm)")}</h3>
      <p>
        {t(
          "เหมาะกับคนที่คุ้น command line. ต้องมี Node.js v18+ ก่อน. ติดตั้งด้วยคำสั่งเดียว:",
          "Best for command-line users. Requires Node.js v18+. Install with one command:",
        )}
      </p>
      <CodeBlock code="npm install -g @anthropic-ai/claude-code" label="terminal" />
      <p>{t("เปิดใช้งานครั้งแรก:", "Start it for the first time:")}</p>
      <CodeBlock code="claude" label="terminal" />

      <Callout tone="warn" title={t("ไม่มี Node.js?", "No Node.js?")}>
        {t(
          "ติดตั้ง Node ผ่าน ",
          "Install Node via ",
        )}
        <a href="https://github.com/nvm-sh/nvm" target="_blank" rel="noreferrer">
          nvm
        </a>
        {t(
          " (แนะนำ) แล้วรัน ",
          " (recommended), then run ",
        )}
        <code>nvm install --lts</code>
        {t(". ห้ามใช้ Node เวอร์ชันต่ำกว่า v18.", ". Never use Node older than v18.")}
      </Callout>

      <h3>{t("วิธีที่ 3: VS Code Extension", "Option 3: VS Code Extension")}</h3>
      <ol>
        <li>{t("เปิด VS Code", "Open VS Code")}</li>
        <li>
          {t(
            "กดไอคอน Extensions (หรือ Cmd+Shift+X / Ctrl+Shift+X)",
            "Click Extensions icon (or Cmd+Shift+X / Ctrl+Shift+X)",
          )}
        </li>
        <li>{t('ค้น "Claude Code" → กด Install', 'Search "Claude Code" → click Install')}</li>
        <li>{t("ล็อกอินด้วยบัญชี Anthropic", "Sign in with your Anthropic account")}</li>
      </ol>

      <h3>{t("ตรวจสอบว่าติดตั้งสำเร็จ", "Verify your install")}</h3>
      <p>{t("ใน terminal:", "In a terminal:")}</p>
      <CodeBlock code="claude --version" label="terminal" />
      <p>
        {t(
          "ถ้าเห็นเลข version แสดงว่าใช้งานได้แล้ว 🎉",
          "If you see a version number, you're good to go 🎉",
        )}
      </p>
    </SectionCard>
  );
}
