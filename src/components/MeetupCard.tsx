"use client";

import type { Meetup } from "@/data/types";
import { useClubState } from "@/hooks/useClubState";
import { useLanguage } from "@/hooks/useLanguage";

const accentClasses = {
  red: "border-[#ff5148]/35 bg-[#ff5148]/10 text-[#ff8b85]",
  lime: "border-[#c8ff3d]/35 bg-[#c8ff3d]/10 text-[#c8ff3d]",
  cyan: "border-[#78e3ff]/35 bg-[#78e3ff]/10 text-[#78e3ff]",
};

export function MeetupCard({ meetup }: { meetup: Meetup }) {
  const {
    interestedMeetups,
    savedMeetups,
    toggleMeetupInterest,
    toggleMeetupSave,
  } = useClubState();
  const { pick } = useLanguage();
  const interested = interestedMeetups.includes(meetup.id);
  const saved = savedMeetups.includes(meetup.id);

  return (
    <article className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-black uppercase ${accentClasses[meetup.accent]}`}
          >
            {pick(meetup.city, meetup.cityRu)}
          </span>
          <h2 className="mt-4 text-3xl font-black leading-none">
            {pick(meetup.title, meetup.titleRu)}
          </h2>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-right">
          <p className="font-mono text-xl font-black">{meetup.spotsLeft}</p>
          <p className="text-[11px] font-bold uppercase text-zinc-500">
            {pick("spots", "мест")}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-zinc-300">
        {pick(meetup.description, meetup.descriptionRu)}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-2xl border border-white/10 bg-black/25 p-3">
          <p className="font-black">{pick(meetup.date, meetup.dateRu)}</p>
          <p className="text-xs text-zinc-500">{meetup.time}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/25 p-3">
          <p className="font-black">{pick(meetup.venue, meetup.venueRu)}</p>
          <p className="text-xs text-zinc-500">
            {pick(`${meetup.capacity} capacity`, `${meetup.capacity} мест`)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(pick(meetup.tags.join("|"), meetup.tagsRu.join("|"))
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

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => toggleMeetupInterest(meetup.id)}
          className={`rounded-2xl px-4 py-3 text-sm font-black transition duration-200 active:scale-[0.98] ${
            interested
              ? "bg-[#c8ff3d] text-[#101010]"
              : "border border-white/10 bg-white/[0.04] text-white"
          }`}
        >
          {interested
            ? pick("Interested", "Интерес сохранен")
            : pick("I am interested", "Мне интересно")}
        </button>
        <button
          type="button"
          onClick={() => toggleMeetupSave(meetup.id)}
          className={`rounded-2xl px-4 py-3 text-sm font-black transition duration-200 active:scale-[0.98] ${
            saved
              ? "bg-white text-[#101010]"
              : "border border-white/10 bg-white/[0.04] text-white"
          }`}
        >
          {saved ? pick("Saved", "Сохранено") : pick("Save event", "Сохранить")}
        </button>
      </div>
    </article>
  );
}
