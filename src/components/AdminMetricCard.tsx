"use client";

import type { AdminMetric } from "@/data/types";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminMetricCard({ metric }: { metric: AdminMetric }) {
  const { pick } = useLanguage();

  return (
    <article className="rounded-[24px] border border-white/10 bg-white/[0.06] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-black text-zinc-300">
          {pick(metric.label, metric.labelRu)}
        </p>
        <span className="rounded-full border border-[#c8ff3d]/30 bg-[#c8ff3d]/10 px-2 py-1 text-[11px] font-black text-[#c8ff3d]">
          {metric.delta}
        </span>
      </div>
      <p className="mt-5 font-mono text-4xl font-black leading-none text-white">
        {metric.value}
      </p>
      <p className="mt-3 text-sm leading-6 text-zinc-400">
        {pick(metric.caption, metric.captionRu)}
      </p>
    </article>
  );
}
