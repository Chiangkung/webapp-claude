"use client";

import { useLanguage } from "@/lib/i18n-context";
import { SectionCard } from "@/components/SectionCard";
import { Callout } from "@/components/Callout";
import { CodeBlock } from "@/components/CodeBlock";

export function WorkflowSection() {
  const { t } = useLanguage();

  return (
    <SectionCard
      id="workflow"
      index={7}
      badge={t("บทที่ 7", "Chapter 7")}
      title={t("Workflow ที่ดี", "A Workflow That Works")}
      subtitle={t(
        "5 ขั้นตอนที่ช่วยให้ทุกงานเดินตามแผน + แก้ปัญหาน้อยลง",
        "5 steps that keep every task on track and reduce rework.",
      )}
    >
      <ol className="not-prose space-y-4">
        <Step
          n="01"
          titleTh="วางแผนก่อน (ห้ามข้าม)"
          titleEn="Plan first (never skip)"
          bodyTh="พูดเป้าหมาย เทคโนโลยี ข้อจำกัด — ขอให้ Claude วางแผนกลับมาก่อน. อย่าให้เริ่มเขียนโค้ดทันที. ใช้คำว่า 'วางแผนก่อน อย่าเพิ่งเขียนโค้ด'."
          bodyEn="State goal + tech + constraints, ask Claude to plan back first. Don't let it code immediately. Use 'plan first, don't write code yet'."
        />
        <Step
          n="02"
          titleTh="ตรวจแผน + อนุมัติ"
          titleEn="Review + approve the plan"
          bodyTh="อ่านแผน เห็นด้วยตรงไหน ไม่เห็นด้วยตรงไหน — แก้ก่อนเริ่ม. นี่คือจุดที่คุณประหยัด token ได้มากที่สุด (แก้แผนถูกกว่าแก้โค้ด)."
          bodyEn="Read the plan, agree or push back — fix before starting. This is where you save the most tokens (changing a plan is cheap; changing code is expensive)."
        />
        <Step
          n="03"
          titleTh="ทำทีละขั้น — ห้ามทำทีเดียว 10 อย่าง"
          titleEn="One step at a time — never 10 things at once"
          bodyTh="ขั้นเล็ก = ทดสอบง่าย = ผิดน้อย. ถ้าผิดที่ขั้น 3 จะแก้ง่ายกว่าผิดตอนขั้น 10."
          bodyEn="Small steps = easy to test = fewer mistakes. Fixing at step 3 is easier than at step 10."
        />
        <Step
          n="04"
          titleTh="ทดสอบทันทีทุกขั้น"
          titleEn="Test immediately after each step"
          bodyTh="รันโปรแกรม / รัน test / ดูผล. อย่ายอมข้ามไปขั้นถัดไปถ้ายังไม่ผ่านขั้นนี้."
          bodyEn="Run the program, run tests, look at the result. Don't move on until this step works."
        />
        <Step
          n="05"
          titleTh="Commit บ่อย ๆ"
          titleEn="Commit frequently"
          bodyTh="ทุกครั้งที่ทำขั้นเล็ก ๆ สำเร็จ ให้ commit. ถ้าพังก็ revert กลับได้ง่าย. ใช้ Conventional Commits: feat:, fix:, docs:, refactor:"
          bodyEn="After each small win, commit. If something breaks, revert easily. Use Conventional Commits: feat:, fix:, docs:, refactor:"
        />
      </ol>

      <h3>{t("Template สั่งงานที่ใช้ได้ทันที", "Copy-paste prompt template")}</h3>
      <CodeBlock
        label={t("ข้อความสั่งงาน", "prompt")}
        code={t(
          `[เป้าหมาย] อยากทำ ___
[โปรเจกต์] ใน folder ___
[เทคโนโลยี] ใช้ ___
[ข้อจำกัด] ห้าม ___ เพราะ ___
[ขั้นตอน] วางแผนก่อน อย่าเพิ่งเขียนโค้ด`,
          `[Goal] I want to ___
[Project] in folder ___
[Tech] using ___
[Constraints] avoid ___ because ___
[Process] plan first, don't write code yet`,
        )}
      />

      <h3>{t("ตัวอย่างจริง", "Real example")}</h3>
      <CodeBlock
        label={t("ข้อความสั่งงาน", "prompt")}
        code={t(
          `[เป้าหมาย] เพิ่มฟีเจอร์พิมพ์ใบเสร็จ
[โปรเจกต์] jeans-business/pos-app
[เทคโนโลยี] Flutter + ESC/POS ผ่าน Bluetooth
[ข้อจำกัด] ต้องพิมพ์เสร็จใน 2 วินาที, รองรับ offline
[ขั้นตอน] ช่วยวางแผน architecture ก่อน ยังไม่ต้องเขียนโค้ด`,
          `[Goal] Add receipt printing feature
[Project] jeans-business/pos-app
[Tech] Flutter + ESC/POS over Bluetooth
[Constraints] Must finish in < 2s, must work offline
[Process] Please plan the architecture first, don't code yet`,
        )}
      />

      <Callout tone="warn" title={t("ห้ามทำเด็ดขาด", "What NEVER to do")}>
        <ul className="my-1 space-y-1">
          <li>{t("❌ พิมพ์คำสั่งคลุมเครือ \"ช่วยทำให้หน่อย\"", "❌ Vague prompts like \"help me build this\"")}</li>
          <li>{t("❌ ไม่ทดสอบเลย ปล่อยให้ Claude เขียนยาว ๆ", "❌ Skip testing while Claude writes huge blocks")}</li>
          <li>{t("❌ คุยเรื่องนึงนานแล้วเปลี่ยนเรื่องโดยไม่ /clear", "❌ Switch topics without /clear (wastes tokens)")}</li>
          <li>{t("❌ ไม่ commit เลย → revert ยาก", "❌ Never commit → impossible to revert")}</li>
        </ul>
      </Callout>
    </SectionCard>
  );
}

function Step({
  n,
  titleTh,
  titleEn,
  bodyTh,
  bodyEn,
}: {
  n: string;
  titleTh: string;
  titleEn: string;
  bodyTh: string;
  bodyEn: string;
}) {
  return (
    <li className="flex gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 font-bold text-amber-300">
        {n}
      </div>
      <div>
        <h4 className="mb-1 text-lg font-semibold text-zinc-50">
          <LangText th={titleTh} en={titleEn} />
        </h4>
        <p className="text-sm text-zinc-400">
          <LangText th={bodyTh} en={bodyEn} />
        </p>
      </div>
    </li>
  );
}

function LangText({ th, en }: { th: string; en: string }) {
  const { t } = useLanguage();
  return <>{t(th, en)}</>;
}
