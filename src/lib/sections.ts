/**
 * Metadata for every section on the page.
 * `id` is used for anchor links + sidebar navigation.
 * `iconName` references a lucide-react icon (kept as string to avoid bundling all icons here).
 */

export type SectionMeta = {
  id: string;
  iconName: string;
  // Title is rendered by each section component, but the sidebar needs labels in both languages.
  titleTh: string;
  titleEn: string;
};

export const SECTIONS: SectionMeta[] = [
  { id: "intro", iconName: "Sparkles", titleTh: "เริ่มต้น", titleEn: "Start Here" },
  { id: "what-is-it", iconName: "HelpCircle", titleTh: "Claude Code คืออะไร", titleEn: "What is Claude Code" },
  { id: "capabilities", iconName: "Wrench", titleTh: "ทำอะไรได้บ้าง", titleEn: "Capabilities" },
  { id: "ways-to-use", iconName: "LayoutGrid", titleTh: "4 รูปแบบการใช้", titleEn: "4 Ways to Use" },
  { id: "installation", iconName: "Download", titleTh: "การติดตั้ง", titleEn: "Installation" },
  { id: "first-steps", iconName: "Footprints", titleTh: "เริ่มใช้งานครั้งแรก", titleEn: "First Steps" },
  { id: "power-ups", iconName: "Zap", titleTh: "องค์ประกอบเสริม", titleEn: "Power-ups" },
  { id: "workflow", iconName: "GitBranch", titleTh: "Workflow ที่ดี", titleEn: "Workflow" },
  { id: "token-saving", iconName: "Coins", titleTh: "ประหยัด Token + เวลา", titleEn: "Save Tokens & Time" },
  { id: "learn-next", iconName: "GraduationCap", titleTh: "เรียนต่อ", titleEn: "Learn Next" },
];
