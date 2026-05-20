"use client";

import { useLanguage } from "@/lib/i18n-context";
import { SectionCard } from "@/components/SectionCard";
import { Callout } from "@/components/Callout";
import { CodeBlock } from "@/components/CodeBlock";

export function FirstStepsSection() {
  const { t } = useLanguage();

  return (
    <SectionCard
      id="first-steps"
      index={5}
      badge={t("บทที่ 5", "Chapter 5")}
      title={t("เริ่มใช้งานครั้งแรก", "First Steps")}
      subtitle={t(
        "5 คำสั่งที่ทุกคนควรลองในวันแรก",
        "5 commands everyone should try on day one.",
      )}
    >
      <h3>{t("1. เปิด Claude Code ในโปรเจกต์", "1. Open Claude Code in your project")}</h3>
      <CodeBlock code={`cd ~/my-project\nclaude`} label="terminal" />
      <p>
        {t(
          "เปิดใน Desktop: กด ",
          "Desktop: click ",
        )}
        <strong>{t('"Open Folder"', '"Open Folder"')}</strong>
        {t(
          " แล้วเลือกโฟลเดอร์โปรเจกต์ของคุณ — Claude Code จะอ่านไฟล์ในโฟลเดอร์นั้นได้",
          " then pick your project folder — Claude Code will read files inside.",
        )}
      </p>

      <h3>{t("2. ทดลองสั่งงานง่าย ๆ", "2. Try a simple prompt")}</h3>
      <p>{t("ลองพิมพ์ในแชต:", "Try typing in the chat:")}</p>
      <CodeBlock
        code={t(
          "ช่วยสรุปให้หน่อยว่าในโฟลเดอร์นี้มีไฟล์อะไรบ้าง และโปรเจกต์นี้ทำอะไร",
          "Give me a summary of this folder — what files are here and what does this project do?",
        )}
        label={t("ข้อความสั่งงาน", "prompt")}
      />
      <p>
        {t(
          "Claude จะอ่านไฟล์ในเครื่องคุณจริง ๆ แล้วตอบ. นี่คือสิ่งที่ทำให้ Claude Code ต่างจาก ChatGPT.",
          "Claude will actually read your files and answer. This is what makes it different from ChatGPT.",
        )}
      </p>

      <h3>{t("3. สร้าง CLAUDE.md อัตโนมัติ", "3. Auto-generate CLAUDE.md")}</h3>
      <p>{t("คำสั่งทอง:", "The golden command:")}</p>
      <CodeBlock code="/init" label={t("slash command", "slash command")} />
      <p>
        {t(
          "คำสั่งนี้จะให้ Claude อ่านโปรเจกต์ของคุณ แล้วสร้างไฟล์ ",
          "This makes Claude read your project and create a ",
        )}
        <code>CLAUDE.md</code>
        {t(
          " ที่บรรยายโปรเจกต์ให้เอง. ครั้งหน้าที่เปิดใช้ Claude จะรู้ทันทีว่าโปรเจกต์นี้ทำอะไร — ไม่ต้องอธิบายซ้ำ.",
          " describing your project. Next time you open Claude, it'll know your project — no re-explaining.",
        )}
      </p>

      <h3>{t("4. คำสั่งที่ใช้บ่อย", "4. Essential slash commands")}</h3>
      <div className="not-prose overflow-hidden rounded-xl border border-zinc-800">
        <table className="w-full text-sm">
          <thead className="bg-zinc-900/60 text-zinc-400">
            <tr>
              <th className="px-4 py-2 text-left">{t("คำสั่ง", "Command")}</th>
              <th className="px-4 py-2 text-left">{t("ทำอะไร", "What it does")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            <Row cmd="/init" desc={t("สร้าง CLAUDE.md ให้โปรเจกต์", "Generate CLAUDE.md for project")} />
            <Row cmd="/clear" desc={t("ล้างประวัติ — เริ่มใหม่สด ๆ", "Clear history — fresh start")} />
            <Row cmd="/compact" desc={t("ย่อประวัติเก่าให้สั้น (ยังจำได้)", "Compress old history (still remembers)")} />
            <Row cmd="/help" desc={t("ดูคำสั่งทั้งหมด", "List all commands")} />
            <Row cmd="/review" desc={t("ให้ Claude review โค้ดของคุณ", "Have Claude review your code")} />
            <Row cmd="/cost" desc={t("ดูว่าใช้ token ไปเท่าไหร่", "See token usage so far")} />
          </tbody>
        </table>
      </div>

      <h3>{t("5. ออกจากโปรแกรม", "5. Exit Claude Code")}</h3>
      <p>
        {t("กด ", "Press ")}
        <code>Ctrl+D</code>
        {t(" หรือพิมพ์ ", " or type ")}
        <code>/exit</code>
        {t(" — สามารถปิดโปรแกรมได้ทุกเมื่อ ไม่เสียข้อมูล", " — safe to quit anytime, nothing is lost.")}
      </p>

      <Callout tone="key" title={t("เป้าหมายวันแรก", "Day-one goal")}>
        {t(
          "เปิด Claude Code ในโปรเจกต์จริง → รัน /init → ขอให้ Claude อธิบายโปรเจกต์ของคุณกลับมาเป็นภาษาไทย. แค่นี้พอ — ที่เหลือค่อยเรียนทีหลัง.",
          "Open Claude Code in a real project → run /init → ask Claude to explain your project back to you. That's enough — learn the rest later.",
        )}
      </Callout>
    </SectionCard>
  );
}

function Row({ cmd, desc }: { cmd: string; desc: string }) {
  return (
    <tr className="hover:bg-zinc-900/60">
      <td className="px-4 py-2 font-mono text-amber-300">{cmd}</td>
      <td className="px-4 py-2 text-zinc-300">{desc}</td>
    </tr>
  );
}
