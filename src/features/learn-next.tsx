"use client";

import { ExternalLink, BookOpen, MessagesSquare, Video } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";
import { SectionCard } from "@/components/SectionCard";

type Resource = {
  icon: typeof ExternalLink;
  titleTh: string;
  titleEn: string;
  descTh: string;
  descEn: string;
  url: string;
};

const RESOURCES: Resource[] = [
  {
    icon: BookOpen,
    titleTh: "เอกสารทางการ (Official Docs)",
    titleEn: "Official Documentation",
    descTh: "คู่มือทุกฟีเจอร์ของ Claude Code โดย Anthropic",
    descEn: "Every feature documented by Anthropic.",
    url: "https://docs.claude.com/claude-code",
  },
  {
    icon: Video,
    titleTh: "ช่อง YouTube ของ Anthropic",
    titleEn: "Anthropic YouTube",
    descTh: "วิดีโอ demo + tutorial",
    descEn: "Demos and tutorials.",
    url: "https://www.youtube.com/@anthropic-ai",
  },
  {
    icon: MessagesSquare,
    titleTh: "Discord Community",
    titleEn: "Discord Community",
    descTh: "ถามคำถาม แลกเปลี่ยน workflow กับนักพัฒนาทั่วโลก",
    descEn: "Ask questions, share workflows with developers worldwide.",
    url: "https://anthropic.com/discord",
  },
];

type FAQ = { qTh: string; qEn: string; aTh: string; aEn: string };

const FAQS: FAQ[] = [
  {
    qTh: "Claude Code เก็บข้อมูลของผมไหม?",
    qEn: "Does Claude Code keep my data?",
    aTh: "ไฟล์อยู่ในเครื่องคุณตลอด. Anthropic จะเห็นเฉพาะที่คุณส่งไปในแชต. ตรวจ Privacy Policy ที่เว็บ Anthropic.",
    aEn: "Files stay on your machine. Anthropic only sees what you send in chat. Check Anthropic's Privacy Policy for details.",
  },
  {
    qTh: "ใช้กับโปรเจกต์ลับ / ของบริษัทได้ไหม?",
    qEn: "Can I use it on confidential / company projects?",
    aTh: "ได้ — Anthropic มี Enterprise/Team plan ที่ไม่นำข้อมูลไป train. ปรึกษา IT บริษัทก่อนถ้าไม่แน่ใจ.",
    aEn: "Yes — Anthropic offers Enterprise/Team plans where your data isn't used for training. Check with company IT if unsure.",
  },
  {
    qTh: "ราคาประมาณเท่าไหร่?",
    qEn: "How much does it cost?",
    aTh: "Subscription รายเดือนเริ่มต้น $20 (Pro), $100-200 (Max), หรือใช้ API key จ่ายตาม token. แนะนำ Pro หรือ Max สำหรับใช้ส่วนตัว.",
    aEn: "Monthly subs start at $20 (Pro), $100-200 (Max), or pay-per-token via API key. Recommended: Pro or Max for personal use.",
  },
  {
    qTh: "เริ่มใช้กับ AI ตัวอื่นได้ไหม?",
    qEn: "Can I use it with other AI models?",
    aTh: "Claude Code ทำงานกับ Claude เท่านั้น. ถ้าอยากใช้ GPT-4/Gemini ลองดูเครื่องมือเทียบเคียงอย่าง Aider, Cursor.",
    aEn: "Claude Code only works with Claude. For GPT-4/Gemini, look at Aider, Cursor as alternatives.",
  },
  {
    qTh: "ทำผิดพลาดในโปรเจกต์ Claude จะกู้คืนให้ได้ไหม?",
    qEn: "If Claude makes a mistake, can it undo?",
    aTh: "ถ้าคุณใช้ Git + commit บ่อย ๆ → ใช้ git revert ง่ายมาก. นี่คือเหตุผลที่ commit บ่อย ๆ สำคัญ.",
    aEn: "If you use Git + commit often → git revert is trivial. This is why frequent commits matter.",
  },
];

const GLOSSARY = [
  { term: "Token", th: "หน่วยข้อความที่ AI ใช้คิด (~1 คำ = 1-2 token)", en: "Unit of text AI uses (~1 word = 1-2 tokens)" },
  { term: "Context", th: "ทุกข้อความ + ไฟล์ที่ Claude เห็นใน session", en: "Everything Claude sees in a session" },
  { term: "Prompt", th: "ข้อความที่คุณส่งให้ AI", en: "The message you send to the AI" },
  { term: "CLAUDE.md", th: "ไฟล์กำหนดกฎ + ข้อมูลโปรเจกต์", en: "File with project rules + info" },
  { term: "Slash command", th: "คำสั่งลัด เริ่มต้นด้วย /", en: "Shortcut command starting with /" },
  { term: "Skill", th: "ทักษะเฉพาะทาง เช่น /pdf, /xlsx", en: "Specialized ability like /pdf, /xlsx" },
  { term: "MCP", th: "โปรโตคอลเชื่อมต่อบริการภายนอก", en: "Protocol to connect external services" },
  { term: "Agent / Subagent", th: "ผู้ช่วย AI ที่ Claude สร้างมาให้ทำงานเฉพาะ", en: "AI helper Claude spawns for a focused task" },
  { term: "Hook", th: "code ที่รันอัตโนมัติเมื่อเกิดเหตุการณ์", en: "Code that runs automatically on events" },
  { term: "Worktree", th: "Git feature ที่ทำให้ทำงานหลาย branch พร้อมกันได้", en: "Git feature for parallel branch work" },
];

export function LearnNextSection() {
  const { t } = useLanguage();

  return (
    <SectionCard
      id="learn-next"
      index={9}
      badge={t("บทที่ 9", "Chapter 9")}
      title={t("เรียนต่อ + FAQ + Glossary", "Learn Next + FAQ + Glossary")}
      subtitle={t(
        "แหล่งข้อมูลทางการ + คำตอบคำถามที่พบบ่อย + คำศัพท์ที่ควรรู้",
        "Official resources + common questions + must-know terms.",
      )}
    >
      <h3>{t("แหล่งเรียนรู้ทางการ", "Official Resources")}</h3>
      <div className="not-prose grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {RESOURCES.map((r) => (
          <a
            key={r.url}
            href={r.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-amber-400/40"
          >
            <div className="mb-3 flex items-center gap-2">
              <r.icon className="h-5 w-5 text-amber-300" aria-hidden />
              <ExternalLink
                className="ml-auto h-4 w-4 text-zinc-500 transition group-hover:text-amber-300"
                aria-hidden
              />
            </div>
            <h4 className="mb-1 font-semibold text-zinc-50">{t(r.titleTh, r.titleEn)}</h4>
            <p className="text-sm text-zinc-400">{t(r.descTh, r.descEn)}</p>
          </a>
        ))}
      </div>

      <h3>{t("คำถามที่พบบ่อย (FAQ)", "Frequently Asked Questions")}</h3>
      <div className="not-prose space-y-3">
        {FAQS.map((faq, i) => (
          <details
            key={i}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 open:border-amber-400/30"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-2 font-medium text-zinc-100">
              <span>{t(faq.qTh, faq.qEn)}</span>
              <span className="text-amber-300 transition group-open:rotate-180">▾</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{t(faq.aTh, faq.aEn)}</p>
          </details>
        ))}
      </div>

      <h3>{t("คำศัพท์ที่ควรรู้ (Glossary)", "Must-know Glossary")}</h3>
      <div className="not-prose overflow-hidden rounded-xl border border-zinc-800">
        <table className="w-full text-sm">
          <thead className="bg-zinc-900/60 text-zinc-400">
            <tr>
              <th className="px-4 py-2 text-left">{t("คำ", "Term")}</th>
              <th className="px-4 py-2 text-left">{t("ความหมาย", "Meaning")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {GLOSSARY.map((g) => (
              <tr key={g.term} className="hover:bg-zinc-900/60">
                <td className="px-4 py-2 font-mono text-amber-300">{g.term}</td>
                <td className="px-4 py-2 text-zinc-300">{t(g.th, g.en)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="not-prose mt-12 rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-400/10 to-rose-400/5 p-8 text-center">
        <h3 className="text-2xl font-bold text-zinc-50">
          {t("คุณพร้อมเริ่มแล้ว 🎉", "You're ready to start 🎉")}
        </h3>
        <p className="mt-2 text-zinc-300">
          {t(
            "เปิด Claude Code → cd ไปยังโปรเจกต์ → รัน /init → เริ่มเลย",
            "Open Claude Code → cd into your project → run /init → start.",
          )}
        </p>
      </div>
    </SectionCard>
  );
}
