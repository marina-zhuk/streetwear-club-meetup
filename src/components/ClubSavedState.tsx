"use client";

import { drops } from "@/data/drops";
import { meetups } from "@/data/meetups";
import { useClubState } from "@/hooks/useClubState";
import { useLanguage } from "@/hooks/useLanguage";

export function ClubSavedState() {
  const { pick } = useLanguage();
  const {
    savedMeetups,
    interestedMeetups,
    interestedDrops,
    earlyAccessDrops,
    resetDemoState,
  } = useClubState();

  const savedMeetupItems = meetups.filter((meetup) =>
    savedMeetups.includes(meetup.id),
  );
  const interestedMeetupItems = meetups.filter((meetup) =>
    interestedMeetups.includes(meetup.id),
  );
  const interestedDropItems = drops.filter((drop) =>
    interestedDrops.includes(drop.id),
  );
  const earlyAccessItems = drops.filter((drop) =>
    earlyAccessDrops.includes(drop.id),
  );

  const groups = [
    {
      title: "Saved meetups",
      titleRu: "Сохраненные встречи",
      items: savedMeetupItems.map((item) => pick(item.title, item.titleRu)),
      empty: "No saved meetups yet.",
      emptyRu: "Сохраненных встреч пока нет.",
    },
    {
      title: "Meetup interest",
      titleRu: "Интерес к встречам",
      items: interestedMeetupItems.map((item) => pick(item.title, item.titleRu)),
      empty: "No meetup interest marked yet.",
      emptyRu: "Интерес к встречам пока не отмечен.",
    },
    {
      title: "Interested drops",
      titleRu: "Интересные дропы",
      items: interestedDropItems.map((item) => pick(item.name, item.nameRu)),
      empty: "No drop interest marked yet.",
      emptyRu: "Интерес к дропам пока не отмечен.",
    },
    {
      title: "Early access",
      titleRu: "Ранний доступ",
      items: earlyAccessItems.map((item) => pick(item.name, item.nameRu)),
      empty: "No early access unlocked yet.",
      emptyRu: "Ранний доступ пока не открыт.",
    },
  ];

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase text-[#ff8b85]">
            {pick("Saved state", "Сохраненные сигналы")}
          </p>
          <h2 className="mt-2 text-3xl font-black leading-none">
            {pick(
              "What the member has signaled",
              "Какие сигналы оставил участник",
            )}
          </h2>
        </div>
        <button
          type="button"
          onClick={resetDemoState}
          className="rounded-full border border-white/10 bg-black/30 px-3 py-2 text-xs font-black text-zinc-300 transition duration-200 active:scale-[0.98]"
        >
          {pick("Reset demo", "Сбросить тестовые данные")}
        </button>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {groups.map((group) => (
          <article
            key={group.title}
            className="rounded-[24px] border border-white/10 bg-black/25 p-4"
          >
            <p className="text-sm font-black text-white">
              {pick(group.title, group.titleRu)}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.length > 0 ? (
                group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-bold text-zinc-300"
                  >
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-sm text-zinc-500">
                  {pick(group.empty, group.emptyRu)}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
