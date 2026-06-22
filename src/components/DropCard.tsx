"use client";

import type { Drop } from "@/data/types";
import { useClubState } from "@/hooks/useClubState";
import { useLanguage } from "@/hooks/useLanguage";

const accentStyles = {
  red: "from-[#ff5148] to-[#32100f]",
  lime: "from-[#c8ff3d] to-[#27330d]",
  cyan: "from-[#78e3ff] to-[#10242b]",
};

export function DropCard({ drop }: { drop: Drop }) {
  const {
    points,
    interestedDrops,
    earlyAccessDrops,
    toggleDropInterest,
    unlockEarlyAccess,
  } = useClubState();
  const { pick } = useLanguage();
  const interested = interestedDrops.includes(drop.id);
  const earlyAccess = earlyAccessDrops.includes(drop.id);
  const canUnlock = points >= drop.earlyAccessPoints;

  return (
    <article className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div
        className={`relative min-h-44 bg-gradient-to-br ${accentStyles[drop.accent]} p-5`}
      >
        <div className="absolute bottom-5 right-5 h-24 w-28 rotate-[-8deg] rounded-[28px] border border-white/30 bg-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur" />
        <div className="absolute bottom-9 right-12 h-16 w-20 rotate-[12deg] rounded-[22px] border border-black/15 bg-black/20" />
        <span className="relative inline-flex rounded-full bg-black/35 px-3 py-1 text-[11px] font-black uppercase text-white">
          {pick(drop.status, drop.statusRu)}
        </span>
        <h2 className="relative mt-8 max-w-[8ch] text-4xl font-black leading-none text-white">
          {pick(drop.name, drop.nameRu)}
        </h2>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase text-zinc-500">
              {pick(drop.category, drop.categoryRu)}
            </p>
            <p className="mt-1 text-sm leading-6 text-zinc-300">
              {pick(drop.description, drop.descriptionRu)}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-right">
            <p className="font-mono text-2xl font-black">{drop.heatScore}</p>
            <p className="text-[11px] font-bold uppercase text-zinc-500">
              {pick("heat", "интерес")}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-2xl border border-white/10 bg-black/25 p-3">
            <p className="font-black">
              {pick(drop.releaseDate, drop.releaseDateRu)}
            </p>
            <p className="text-xs text-zinc-500">
              {pick("release", "релиз")}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/25 p-3">
            <p className="font-black">{drop.priceRange}</p>
            <p className="text-xs text-zinc-500">
              {pick(drop.stockHint, drop.stockHintRu)}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(pick(drop.tags.join("|"), drop.tagsRu.join("|"))
            .split("|")
            .filter(Boolean)
          ).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-xs font-bold text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 grid gap-3">
          <button
            type="button"
            onClick={() => toggleDropInterest(drop.id)}
            className={`rounded-2xl px-4 py-3 text-sm font-black transition duration-200 active:scale-[0.98] ${
              interested
                ? "bg-[#c8ff3d] text-[#101010]"
                : "border border-white/10 bg-white/[0.04] text-white"
            }`}
          >
            {interested
              ? pick("Interest saved", "Интерес сохранен")
              : pick("Mark drop interest", "Отметить интерес")}
          </button>
          <button
            type="button"
            onClick={() => unlockEarlyAccess(drop.id)}
            disabled={!canUnlock || earlyAccess}
            className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm font-black text-white transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:text-zinc-500"
          >
            {earlyAccess
              ? pick("Early access unlocked", "Ранний доступ открыт")
              : canUnlock
                ? pick(
                    `Unlock early access (${drop.earlyAccessPoints} pts)`,
                    `Открыть ранний доступ (${drop.earlyAccessPoints} баллов)`,
                  )
                : pick(
                    `Need ${drop.earlyAccessPoints - points} more pts`,
                    `Нужно еще ${drop.earlyAccessPoints - points} баллов`,
                  )}
          </button>
        </div>
      </div>
    </article>
  );
}
