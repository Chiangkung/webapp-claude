/**
 * Shared wrapper around each guide section.
 * - Provides consistent spacing + heading style
 * - Hosts the anchor id for navigation
 * - Renders a colored vertical accent + index number
 */

import type { ReactNode } from "react";

type SectionCardProps = {
  id: string;
  index: number;
  badge: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function SectionCard({ id, index, badge, title, subtitle, children }: SectionCardProps) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-zinc-800/80 py-16 first:border-t-0 first:pt-0"
    >
      <div className="mb-8 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
          <span className="text-lg font-bold tabular-nums">{String(index).padStart(2, "0")}</span>
        </div>
        <div className="flex-1">
          <p className="mb-2 inline-block rounded-full bg-amber-400/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
            {badge}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">{title}</h2>
          {subtitle ? <p className="mt-2 text-lg text-zinc-400">{subtitle}</p> : null}
        </div>
      </div>
      <div className="prose prose-invert max-w-none prose-headings:scroll-mt-24 prose-strong:text-zinc-100 prose-a:text-amber-300 prose-a:no-underline hover:prose-a:underline">
        {children}
      </div>
    </section>
  );
}
