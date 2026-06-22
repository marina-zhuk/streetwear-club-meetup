"use client";

import Link from "next/link";
import { styleInterests } from "@/data/quiz";
import { useClubState } from "@/hooks/useClubState";
import { useLanguage } from "@/hooks/useLanguage";

function localizeCity(city: string) {
  if (city === "Moscow") {
    return "Москва";
  }

  if (city === "Saint Petersburg") {
    return "Санкт-Петербург";
  }

  return city;
}

export function MemberCard() {
  const { member, quizResult, points } = useClubState();
  const { pick } = useLanguage();

  if (!member) {
    return (
      <section className="rounded-[28px] border border-[#ff5148]/30 bg-[#ff5148]/10 p-5">
        <p className="text-xs font-black uppercase text-[#ff8b85]">
          {pick("No member profile", "Профиль не создан")}
        </p>
        <h2 className="mt-2 text-3xl font-black leading-none">
          {pick(
            "Join before collecting perks",
            "Вступи, чтобы собирать привилегии",
          )}
        </h2>
        <p className="mt-3 text-sm leading-6 text-zinc-300">
          {pick(
            "Membership stores nickname, city, interests, points, and style signals locally for the demo.",
            "Участие локально сохраняет никнейм, город, интересы, баллы и сигналы стиля для этой демоверсии.",
          )}
        </p>
        <Link
          href="/onboarding"
          className="mt-5 inline-flex rounded-2xl bg-[#ff5148] px-5 py-3 text-sm font-black text-white transition duration-200 active:scale-[0.98]"
        >
          {pick("Open onboarding", "Открыть анкету")}
        </Link>
      </section>
    );
  }

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase text-[#c8ff3d]">
            {pick("Member card", "Карта участника")}
          </p>
          <h2 className="mt-2 text-4xl font-black leading-none">
            {member.nickname}
          </h2>
          <p className="mt-2 text-sm font-bold text-zinc-400">
            {pick(member.city, localizeCity(member.city))}
          </p>
        </div>
        <div className="grid size-16 place-items-center rounded-3xl border border-white/15 bg-white text-xl font-black text-[#101010]">
          SC
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2">
        <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
          <p className="font-mono text-3xl font-black">{points}</p>
          <p className="text-xs font-bold uppercase text-zinc-500">
            {pick("points", "баллы")}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
          <p className="text-lg font-black">
            {quizResult
              ? pick(quizResult.profile.title, quizResult.profile.titleRu)
              : pick("Unprofiled", "Без профиля")}
          </p>
          <p className="text-xs font-bold uppercase text-zinc-500">
            {pick("style", "стиль")}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {member.interests.map((interest) => (
          <span
            key={interest}
            className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-xs font-bold text-zinc-300"
          >
            {pick(
              interest,
              styleInterests.find((item) => item.label === interest)?.labelRu ??
                interest,
            )}
          </span>
        ))}
      </div>
    </section>
  );
}
