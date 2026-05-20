"use client";

import { useLanguage } from "@/lib/i18n-context";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-16 border-t border-zinc-800 py-8 text-center text-sm text-zinc-500">
      <p>
        {t(
          "สร้างด้วย ❤️ เพื่อมือใหม่ทุกคน — Built with Next.js + Tailwind + Vercel.",
          "Made with ❤️ for beginners — Built with Next.js + Tailwind + Vercel.",
        )}
      </p>
      <p className="mt-2">
        {t(
          "ไม่ได้สังกัด Anthropic อย่างเป็นทางการ — เป็นคู่มืออิสระจากผู้เรียน",
          "Not officially affiliated with Anthropic — an independent learner's guide.",
        )}
      </p>
    </footer>
  );
}
