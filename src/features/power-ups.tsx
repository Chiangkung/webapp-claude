"use client";

import { FileCode2, Slash, Sparkles, Plug, Users } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";
import { SectionCard } from "@/components/SectionCard";
import { Callout } from "@/components/Callout";
import { CodeBlock } from "@/components/CodeBlock";

export function PowerUpsSection() {
  const { t } = useLanguage();

  return (
    <SectionCard
      id="power-ups"
      index={6}
      badge={t("บทที่ 6", "Chapter 6")}
      title={t("องค์ประกอบเสริม — Power-ups", "Power-ups")}
      subtitle={t(
        "5 เครื่องมือเสริมที่จะยกระดับการใช้งานของคุณ",
        "5 add-ons that level up your usage.",
      )}
    >
      <PowerUp
        icon={<FileCode2 className="h-5 w-5 text-amber-300" />}
        title={t("1. CLAUDE.md — สมุดบันทึกของโปรเจกต์", "1. CLAUDE.md — your project's memory")}
      >
        <p>
          {t(
            "ไฟล์ Markdown ที่ Claude อ่านทุกครั้งที่เริ่มงาน. ใส่กฎ, ข้อมูลโปรเจกต์, คำสั่งที่ใช้บ่อย — ไม่ต้องอธิบายซ้ำตลอดเวลา. มี 3 ระดับซ้อนกัน:",
            "A Markdown file Claude reads every session. Put rules, project info, common commands — never re-explain again. Three nested levels:",
          )}
        </p>
        <ul>
          <li>
            <code>~/.claude/CLAUDE.md</code> — <strong>Global</strong>{" "}
            {t("(ทุกโปรเจกต์)", "(every project)")}
          </li>
          <li>
            <code>workspace/CLAUDE.md</code> — <strong>Workspace</strong>{" "}
            {t("(หลายโปรเจกต์ที่เกี่ยวกัน)", "(related projects)")}
          </li>
          <li>
            <code>project/CLAUDE.md</code> — <strong>Project</strong>{" "}
            {t("(เฉพาะโปรเจกต์เดียว)", "(this project only)")}
          </li>
        </ul>
        <p>
          {t(
            "ตัวอย่างกฎที่ใส่ใน Global: ",
            "Example rules in Global: ",
          )}
          <em>{t('"คุยกับฉันเป็นภาษาไทย แต่เขียนโค้ดเป็นภาษาอังกฤษ"', '"Talk to me in Thai but write code in English"')}</em>
        </p>
      </PowerUp>

      <PowerUp
        icon={<Slash className="h-5 w-5 text-amber-300" />}
        title={t("2. Slash Commands — คำสั่งลัด", "2. Slash Commands — shortcuts")}
      >
        <p>
          {t(
            "พิมพ์ ",
            "Type ",
          )}
          <code>/</code>
          {t(
            " แล้วเลือกคำสั่งสำเร็จรูป. มีของพร้อมใช้ + สร้างของตัวเองได้.",
            " to pick a ready-made command. Built-ins + you can create your own.",
          )}
        </p>
        <ul>
          <li>
            <code>/init</code> — {t("สร้าง CLAUDE.md", "create CLAUDE.md")}
          </li>
          <li>
            <code>/clear</code>, <code>/compact</code> —{" "}
            {t("จัดการ context (ประหยัด token)", "manage context (saves tokens)")}
          </li>
          <li>
            <code>/review</code>, <code>/security-review</code> —{" "}
            {t("ตรวจ code / ช่องโหว่", "review code / security")}
          </li>
        </ul>
      </PowerUp>

      <PowerUp
        icon={<Sparkles className="h-5 w-5 text-amber-300" />}
        title={t("3. Skills — ทักษะเฉพาะทาง", "3. Skills — specialized abilities")}
      >
        <p>
          {t(
            "สอน Claude ให้ทำเรื่องเฉพาะทางได้เอง เช่น สร้าง PDF, Excel, presentation, design poster. Anthropic ติดตั้งให้ทันทีหลายตัว เช่น:",
            "Teach Claude specialized tasks like creating PDFs, Excel files, presentations, posters. Anthropic ships several built-in:",
          )}
        </p>
        <ul>
          <li>
            <code>pdf</code>, <code>docx</code>, <code>xlsx</code>, <code>pptx</code> —{" "}
            {t("จัดการเอกสาร", "document handling")}
          </li>
          <li>
            <code>canvas-design</code> — {t("ออกแบบโปสเตอร์ + กราฟิก", "design posters & graphics")}
          </li>
          <li>
            <code>brand-guidelines</code> — {t("ใช้แบรนด์ Anthropic", "apply Anthropic brand")}
          </li>
        </ul>
        <p>
          {t("เรียกใช้:", "Invoke with:")}
        </p>
        <CodeBlock code="/pdf" label="slash" />
      </PowerUp>

      <PowerUp
        icon={<Plug className="h-5 w-5 text-amber-300" />}
        title={t("4. MCP — เชื่อมต่อบริการภายนอก", "4. MCP — connect external services")}
      >
        <p>
          {t(
            "MCP (Model Context Protocol) ทำให้ Claude คุยกับบริการอื่นได้ เช่น Slack, Notion, GitHub, Google Drive, ฐานข้อมูล. ตั้งค่าใน ",
            "MCP (Model Context Protocol) lets Claude talk to outside services like Slack, Notion, GitHub, Google Drive, databases. Configure in ",
          )}
          <code>~/.claude/settings.json</code>.
        </p>
        <Callout tone="tip">
          {t(
            "เริ่มจาก MCP ของ GitHub ก่อน — Claude จะอ่าน issue, สร้าง PR, รีวิว PR ให้ได้",
            "Start with the GitHub MCP — Claude can read issues, open PRs, review PRs for you.",
          )}
        </Callout>
      </PowerUp>

      <PowerUp
        icon={<Users className="h-5 w-5 text-amber-300" />}
        title={t("5. Subagents — ลูกทีม", "5. Subagents — your team")}
      >
        <p>
          {t(
            "ให้ Claude สร้าง \"ลูกน้อง\" ที่ทำงานเฉพาะอย่าง — เหมาะเมื่อต้องการ context แยก เช่น agent ตัวหนึ่งทำงานหนึ่ง อีกตัวรีวิว.",
            'Have Claude spawn sub-agents for specific tasks — useful when contexts should be isolated, e.g., one agent works, another reviews.',
          )}
        </p>
        <p>
          {t("ตัวที่มาให้:", "Built-in agents:")}
          <strong> Plan</strong>, <strong>Explore</strong>, <strong>general-purpose</strong>,{" "}
          <strong>code-reviewer</strong>{" "}
          {t("และอื่น ๆ", "and more")}.
        </p>
      </PowerUp>

      <Callout tone="key" title={t("ลำดับที่ควรเรียน", "Suggested learning order")}>
        {t(
          "1) CLAUDE.md (สำคัญที่สุด) → 2) Slash Commands → 3) Skills → 4) MCP → 5) Subagents",
          "1) CLAUDE.md (most important) → 2) Slash Commands → 3) Skills → 4) MCP → 5) Subagents",
        )}
      </Callout>
    </SectionCard>
  );
}

function PowerUp({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="not-prose mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
      <div className="mb-3 flex items-center gap-2">
        {icon}
        <h3 className="text-xl font-semibold text-zinc-50">{title}</h3>
      </div>
      <div className="prose prose-invert max-w-none text-sm prose-strong:text-zinc-100 prose-a:text-amber-300">
        {children}
      </div>
    </div>
  );
}
