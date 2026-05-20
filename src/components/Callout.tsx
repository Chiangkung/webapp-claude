/**
 * Small attention box for tips, warnings, and key takeaways.
 * Three tones map to common section needs.
 */

import { Info, AlertTriangle, Lightbulb } from "lucide-react";
import type { ReactNode } from "react";

type Tone = "tip" | "warn" | "key";

const TONE_STYLES: Record<Tone, { container: string; icon: string; Icon: typeof Info }> = {
  tip: {
    container: "border-sky-400/30 bg-sky-400/5 text-sky-100",
    icon: "text-sky-300",
    Icon: Info,
  },
  warn: {
    container: "border-rose-400/30 bg-rose-400/5 text-rose-100",
    icon: "text-rose-300",
    Icon: AlertTriangle,
  },
  key: {
    container: "border-amber-400/30 bg-amber-400/5 text-amber-100",
    icon: "text-amber-300",
    Icon: Lightbulb,
  },
};

export function Callout({
  tone = "tip",
  title,
  children,
}: {
  tone?: Tone;
  title?: string;
  children: ReactNode;
}) {
  const { container, icon, Icon } = TONE_STYLES[tone];
  return (
    <div className={`my-6 rounded-xl border px-4 py-3 ${container}`}>
      <div className="flex gap-3">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${icon}`} aria-hidden />
        <div className="flex-1">
          {title ? <p className="mb-1 font-semibold">{title}</p> : null}
          <div className="text-sm leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}
