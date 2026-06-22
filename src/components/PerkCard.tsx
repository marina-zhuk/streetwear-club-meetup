"use client";

import type { Perk } from "@/data/types";
import { useClubState } from "@/hooks/useClubState";
import { useLanguage } from "@/hooks/useLanguage";

export function PerkCard({ perk }: { perk: Perk }) {
  const { points } = useClubState();
  const { pick } = useLanguage();
  const unlocked = points >= perk.pointsRequired;

  return (
    <article
      className={`rounded-[24px] border p-4 transition duration-200 ${
        unlocked
          ? "border-[#c8ff3d]/35 bg-[#c8ff3d]/12"
          : "border-white/10 bg-white/[0.04]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-black uppercase text-zinc-500">
            {pick(perk.tier, perk.tierRu)}
          </p>
          <h3 className="mt-2 text-xl font-black leading-tight">
            {pick(perk.title, perk.titleRu)}
          </h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-[11px] font-black ${
            unlocked ? "bg-[#c8ff3d] text-[#101010]" : "bg-white/10 text-zinc-400"
          }`}
        >
          {unlocked
            ? pick("Unlocked", "Открыто")
            : pick(`${perk.pointsRequired} pts`, `${perk.pointsRequired} баллов`)}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-zinc-300">
        {pick(perk.description, perk.descriptionRu)}
      </p>
    </article>
  );
}
