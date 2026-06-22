"use client";

import { ReferralBox } from "@/components/ReferralBox";
import { useLanguage } from "@/hooks/useLanguage";

export default function InvitePage() {
  const { pick } = useLanguage();
  const notes = [
    {
      en: "50 points for each mock invite",
      ru: "50 баллов за каждое тестовое приглашение",
    },
    {
      en: "Referral count persists locally",
      ru: "Счетчик приглашений сохраняется локально",
    },
    {
      en: "Future Bot API can attribute invite links server-side",
      ru: "Будущая интеграция с Bot API сможет учитывать приглашения на сервере",
    },
  ];

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5">
        <p className="text-xs font-black uppercase text-[#c8ff3d]">
          {pick("Referral growth", "Реферальный рост")}
        </p>
        <h1 className="mt-2 text-4xl font-black leading-none">
          {pick(
            "Turn members into growth loops",
            "Преврати участников в канал роста",
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300">
          {pick(
            "The referral flow demonstrates how a fashion brand can reward community builders without adding payment or database complexity.",
            "Реферальный сценарий показывает, как модный бренд может поощрять активных участников без платежей и сложной базы данных.",
          )}
        </p>
      </section>

      <ReferralBox />

      <section className="grid gap-3 md:grid-cols-3">
        {notes.map((item) => (
          <article
            key={item.en}
            className="rounded-[24px] border border-white/10 bg-white/[0.05] p-4 text-sm font-bold leading-6 text-zinc-300"
          >
            {pick(item.en, item.ru)}
          </article>
        ))}
      </section>
    </div>
  );
}
