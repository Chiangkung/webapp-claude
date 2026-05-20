"use client";

import {
  FileText,
  Terminal,
  Search,
  GitMerge,
  TestTube,
  Wand2,
  Globe,
  Workflow,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";
import { SectionCard } from "@/components/SectionCard";
import { Callout } from "@/components/Callout";

type Capability = {
  icon: typeof FileText;
  titleTh: string;
  titleEn: string;
  descTh: string;
  descEn: string;
};

const CAPABILITIES: Capability[] = [
  {
    icon: FileText,
    titleTh: "อ่าน / เขียน / แก้ไฟล์",
    titleEn: "Read / Write / Edit files",
    descTh: "เปิดไฟล์อะไรก็ได้ในเครื่อง สร้างใหม่ แก้ไขแบบมีเป้าหมาย",
    descEn: "Open any file in your project, create new ones, make surgical edits.",
  },
  {
    icon: Terminal,
    titleTh: "รันคำสั่ง terminal",
    titleEn: "Run terminal commands",
    descTh: "ติดตั้ง package, ทดสอบ, build, deploy — เหมือนนั่งหน้า terminal เอง",
    descEn: "Install packages, run tests, build, deploy — like sitting at your terminal.",
  },
  {
    icon: Search,
    titleTh: "ค้นหาในโปรเจกต์",
    titleEn: "Search across codebase",
    descTh: "Grep หรือ search สัญลักษณ์ในไฟล์เป็น 1,000 ๆ ได้ในไม่กี่วินาที",
    descEn: "Grep or find symbols across thousands of files in seconds.",
  },
  {
    icon: GitMerge,
    titleTh: "ใช้ Git ได้เต็มที่",
    titleEn: "Full Git workflow",
    descTh: "commit, branch, merge, review PR, แก้ conflict — บอกเป็นภาษาคนก็พอ",
    descEn: "Commit, branch, merge, review PRs, resolve conflicts — just describe it.",
  },
  {
    icon: TestTube,
    titleTh: "ทดสอบ + debug",
    titleEn: "Test + debug",
    descTh: "รันเทสต์ อ่านผลเอง แก้บั๊กตามที่เจอ",
    descEn: "Run tests, read failures, fix bugs based on what it sees.",
  },
  {
    icon: Wand2,
    titleTh: "Refactor หลายไฟล์พร้อมกัน",
    titleEn: "Multi-file refactoring",
    descTh: "เปลี่ยนชื่อตัวแปร เปลี่ยนโครงสร้าง folder ทั่วทั้งโปรเจกต์",
    descEn: "Rename variables, restructure folders across the entire project.",
  },
  {
    icon: Globe,
    titleTh: "ค้นข้อมูลจากอินเทอร์เน็ต",
    titleEn: "Fetch from the web",
    descTh: "อ่าน docs, ตรวจสอบ API ล่าสุด, ดาวน์โหลดข้อมูล",
    descEn: "Read docs, check latest APIs, pull data from URLs.",
  },
  {
    icon: Workflow,
    titleTh: "วางแผน + ทำงานหลายขั้น",
    titleEn: "Plan + multi-step tasks",
    descTh: "วางแผนก่อน แล้วทำตามแผนทีละขั้น โดยมีคุณตรวจสอบระหว่างทาง",
    descEn: "Plan first, then execute step-by-step with your reviews in between.",
  },
];

export function CapabilitiesSection() {
  const { t } = useLanguage();

  return (
    <SectionCard
      id="capabilities"
      index={2}
      badge={t("บทที่ 2", "Chapter 2")}
      title={t("ทำอะไรได้บ้าง?", "What can it do?")}
      subtitle={t("8 ความสามารถหลักที่คุณจะใช้บ่อย", "8 core capabilities you'll use daily.")}
    >
      <div className="not-prose grid gap-3 sm:grid-cols-2">
        {CAPABILITIES.map((c) => (
          <div
            key={c.titleEn}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-amber-400/40 hover:bg-zinc-900/80"
          >
            <c.icon className="mb-3 h-5 w-5 text-amber-300" aria-hidden />
            <h4 className="mb-1 font-semibold text-zinc-50">{t(c.titleTh, c.titleEn)}</h4>
            <p className="text-sm text-zinc-400">{t(c.descTh, c.descEn)}</p>
          </div>
        ))}
      </div>

      <Callout tone="tip" title={t("เคล็ดลับมือใหม่", "Beginner tip")}>
        {t(
          "ไม่ต้องจำว่ามันทำอะไรได้บ้าง — แค่บอกว่าคุณ \"อยากได้อะไร\" Claude Code จะเลือกใช้เครื่องมือเอง. เช่น \"ช่วยหาว่ามี TODO เหลือกี่อันในโปรเจกต์\" → มันจะใช้ search เอง",
          'You don\'t need to memorize tools — just tell Claude Code what you want. e.g., "find all TODO comments in the project" — it picks the right tool itself.',
        )}
      </Callout>
    </SectionCard>
  );
}
