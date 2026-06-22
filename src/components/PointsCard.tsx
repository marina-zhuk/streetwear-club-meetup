"use client";

import { perks } from "@/data/perks";
import { useClubState } from "@/hooks/useClubState";
import { useLanguage } from "@/hooks/useLanguage";

export function PointsCard() {
  const { points, interestedMeetups, interestedDrops, referralCount } =
    useClubState();
  const { pick } = useLanguage();
  const unlocked = perks.filter((perk) => points >= perk.pointsRequired).length;
  const nextPerk = perks.find((perk) => points < perk.pointsRequired);

  return (
    <section className="rounded-[28px] border border-[#c8ff3d]/30 bg-[#c8ff3d] p-5 text-[#101010] shadow-[0_20px_60px_rgba(200,255,61,0.12)]">
      <p className="text-xs font-black uppercase">
        {pick("Loyalty balance", "Баллы лояльности")}
      </p>
      <div className="mt-3 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-6xl font-black leading-none">{points}</p>
          <p className="mt-1 text-sm font-bold">
            {pick("points collected", "баллов собрано")}
          </p>
        </div>
        <div className="rounded-2xl bg-[#101010] px-4 py-3 text-right text-white">
          <p className="font-mono text-2xl font-black">{unlocked}</p>
          <p className="text-[11px] font-bold uppercase">
            {pick("perks", "награды")}
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-black/15 pt-4 text-sm">
        <div>
          <p className="font-mono text-xl font-black">
            {interestedMeetups.length}
          </p>
          <p className="text-xs font-bold">{pick("meetups", "встречи")}</p>
        </div>
        <div>
          <p className="font-mono text-xl font-black">
            {interestedDrops.length}
          </p>
          <p className="text-xs font-bold">{pick("drops", "дропы")}</p>
        </div>
        <div>
          <p className="font-mono text-xl font-black">{referralCount}</p>
          <p className="text-xs font-bold">{pick("invites", "приглашения")}</p>
        </div>
      </div>

      {nextPerk ? (
        <p className="mt-4 rounded-2xl bg-black/10 px-4 py-3 text-sm font-bold">
          {pick(
            `Next perk: ${nextPerk.title} at ${nextPerk.pointsRequired} points.`,
            `Следующая привилегия: ${nextPerk.titleRu} за ${nextPerk.pointsRequired} баллов.`,
          )}
        </p>
      ) : (
        <p className="mt-4 rounded-2xl bg-black/10 px-4 py-3 text-sm font-bold">
          {pick("Backstage tier unlocked.", "Уровень бэкстейджа открыт.")}
        </p>
      )}
    </section>
  );
}
