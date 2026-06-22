"use client";

import { FormEvent, useMemo, useState } from "react";
import { styleInterests } from "@/data/quiz";
import { useClubState } from "@/hooks/useClubState";
import { useLanguage } from "@/hooks/useLanguage";

const cities = ["Moscow", "Saint Petersburg", "Berlin", "London", "New York"];

export function JoinClubForm() {
  const { member, joinClub } = useClubState();
  const { pick } = useLanguage();
  const [nickname, setNickname] = useState(member?.nickname ?? "");
  const [city, setCity] = useState(member?.city ?? cities[0]);
  const [selected, setSelected] = useState<string[]>(member?.interests ?? []);
  const [error, setError] = useState("");

  const canSubmit = useMemo(
    () => nickname.trim().length >= 2 && selected.length >= 2,
    [nickname, selected],
  );

  function toggleInterest(interest: string) {
    setSelected((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest],
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      setError(
        pick(
          "Add a nickname and choose at least two style interests.",
          "Добавь никнейм и выбери минимум два интереса в стиле.",
        ),
      );
      return;
    }

    joinClub({ nickname, city, interests: selected });
    setError("");
  }

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase text-[#c8ff3d]">
            {pick("Membership", "Участие")}
          </p>
          <h2 className="mt-2 text-3xl font-black leading-none">
            {pick("Join the private list", "Вступить в закрытый клуб")}
          </h2>
        </div>
        {member ? (
          <span className="rounded-full border border-[#c8ff3d]/40 bg-[#c8ff3d]/15 px-3 py-2 text-xs font-black text-[#c8ff3d]">
            {pick("Member", "Участник")}
          </span>
        ) : null}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <label className="block">
          <span className="text-sm font-bold text-zinc-200">
            {pick("Nickname", "Никнейм")}
          </span>
          <input
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            placeholder="marina.archive"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-base font-bold text-white outline-none transition focus:border-[#c8ff3d]"
          />
          <span className="mt-2 block text-xs text-zinc-500">
            {pick(
              "Used for the member card and referral text.",
              "Пойдет в карту участника и текст приглашения.",
            )}
          </span>
        </label>

        <label className="block">
          <span className="text-sm font-bold text-zinc-200">
            {pick("City", "Город")}
          </span>
          <select
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-base font-bold text-white outline-none transition focus:border-[#c8ff3d]"
          >
            {cities.map((item) => (
              <option key={item} value={item}>
                {pick(
                  item,
                  item === "Moscow"
                    ? "Москва"
                    : item === "Saint Petersburg"
                      ? "Санкт-Петербург"
                      : item,
                )}
              </option>
            ))}
          </select>
          <span className="mt-2 block text-xs text-zinc-500">
            {pick(
              "Feeds city segmentation in the demo dashboard.",
              "Попадает в сегментацию по городам на тестовой панели бренда.",
            )}
          </span>
        </label>

        <div>
          <p className="text-sm font-bold text-zinc-200">
            {pick("Style interests", "Интересы в стиле")}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {styleInterests.map((interest) => {
              const active = selected.includes(interest.label);

              return (
                <button
                  key={interest.label}
                  type="button"
                  onClick={() => toggleInterest(interest.label)}
                  className={`rounded-2xl border px-3 py-3 text-left text-sm font-bold transition duration-200 active:scale-[0.98] ${
                    active
                      ? "border-[#c8ff3d] bg-[#c8ff3d] text-[#101010]"
                      : "border-white/10 bg-black/30 text-zinc-300"
                  }`}
                >
                  {pick(interest.label, interest.labelRu)}
                </button>
              );
            })}
          </div>
        </div>

        {error ? (
          <p className="rounded-2xl border border-[#ff5148]/30 bg-[#ff5148]/10 px-4 py-3 text-sm font-bold text-[#ff8b85]">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          className="w-full rounded-2xl bg-[#ff5148] px-5 py-4 text-base font-black text-white transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
          disabled={!canSubmit}
        >
          {pick("Save membership", "Сохранить участие")}
        </button>
      </form>
    </section>
  );
}
