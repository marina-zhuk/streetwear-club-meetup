"use client";

import { MemberCard } from "@/components/MemberCard";
import { PerkCard } from "@/components/PerkCard";
import { PointsCard } from "@/components/PointsCard";
import { ClubSavedState } from "@/components/ClubSavedState";
import { perks } from "@/data/perks";
import { useLanguage } from "@/hooks/useLanguage";

export default function ClubPage() {
  const { pick } = useLanguage();

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5">
        <p className="text-xs font-black uppercase text-[#c8ff3d]">
          {pick("Member profile", "Профиль участника")}
        </p>
        <h1 className="mt-2 text-4xl font-black leading-none">
          {pick(
            "Points, perks, saved interests",
            "Баллы, привилегии и сохраненные интересы",
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300">
          {pick(
            "The club page shows the user-facing value of the funnel: member status, loyalty, style profile, and saved demand signals.",
            "Страница клуба показывает ценность воронки для пользователя: статус участника, лояльность, профиль стиля и сохраненные сигналы спроса.",
          )}
        </p>
      </section>

      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <MemberCard />
        <PointsCard />
      </div>

      <ClubSavedState />

      <section>
        <div className="mb-4">
          <p className="text-xs font-black uppercase text-[#78e3ff]">
            {pick("Perks locker", "Шкаф привилегий")}
          </p>
          <h2 className="mt-2 text-3xl font-black leading-none">
            {pick(
              "Unlockable reasons to keep engaging",
              "Причины возвращаться и открывать новые привилегии",
            )}
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {perks.map((perk) => (
            <PerkCard key={perk.id} perk={perk} />
          ))}
        </div>
      </section>
    </div>
  );
}
