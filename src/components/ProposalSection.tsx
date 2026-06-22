"use client";

import { useLanguage } from "@/hooks/useLanguage";

type ProposalSectionProps = {
  eyebrow: string;
  eyebrowRu: string;
  title: string;
  titleRu: string;
  body: string;
  bodyRu: string;
  points: string[];
  pointsRu: string[];
  accent?: "red" | "lime" | "cyan";
};

const accentClass = {
  red: "text-[#ff8b85] border-[#ff5148]/30 bg-[#ff5148]/10",
  lime: "text-[#c8ff3d] border-[#c8ff3d]/30 bg-[#c8ff3d]/10",
  cyan: "text-[#78e3ff] border-[#78e3ff]/30 bg-[#78e3ff]/10",
};

export function ProposalSection({
  eyebrow,
  eyebrowRu,
  title,
  titleRu,
  body,
  bodyRu,
  points,
  pointsRu,
  accent = "lime",
}: ProposalSectionProps) {
  const { pick } = useLanguage();
  const renderedPoints = pick(points.join("|"), pointsRu.join("|"))
    .split("|")
    .filter(Boolean);

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <span
        className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-black uppercase ${accentClass[accent]}`}
      >
        {pick(eyebrow, eyebrowRu)}
      </span>
      <h2 className="mt-4 text-3xl font-black leading-none">
        {pick(title, titleRu)}
      </h2>
      <p className="mt-3 text-sm leading-6 text-zinc-300">
        {pick(body, bodyRu)}
      </p>
      <div className="mt-5 grid gap-2">
        {renderedPoints.map((point) => (
          <div
            key={point}
            className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm font-bold text-zinc-200"
          >
            {point}
          </div>
        ))}
      </div>
    </section>
  );
}
