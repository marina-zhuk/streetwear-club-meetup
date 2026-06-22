"use client";

import { MeetupCard } from "@/components/MeetupCard";
import { meetups } from "@/data/meetups";
import { useLanguage } from "@/hooks/useLanguage";

export default function MeetupsPage() {
  const { pick } = useLanguage();

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5">
        <p className="text-xs font-black uppercase text-[#ff8b85]">
          {pick("Community events", "События сообщества")}
        </p>
        <h1 className="mt-2 text-4xl font-black leading-none">
          {pick(
            "Upcoming meetups and fit-check nights",
            "Ближайшие встречи и вечера разбора образов",
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300">
          {pick(
            "Mark interest and save events. The signals persist locally and feed the member profile experience.",
            "Отмечай интерес и сохраняй события. Сигналы сохраняются локально и попадают в профиль участника.",
          )}
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {meetups.map((meetup) => (
          <MeetupCard key={meetup.id} meetup={meetup} />
        ))}
      </div>
    </div>
  );
}
