"use client";

import Link from "next/link";
import { HeroSection } from "@/components/HeroSection";
import { PerkCard } from "@/components/PerkCard";
import { DropCard } from "@/components/DropCard";
import { MeetupCard } from "@/components/MeetupCard";
import { drops } from "@/data/drops";
import { meetups } from "@/data/meetups";
import { perks } from "@/data/perks";
import { useLanguage } from "@/hooks/useLanguage";

const valueCards = [
  {
    title: "Community before sales",
    titleRu: "Комьюнити до продаж",
    body: "Collect intent through meetups, saved drops, referrals, and style data before a launch.",
    bodyRu:
      "Собирай интерес через встречи, сохраненные дропы, приглашения и данные о стиле до запуска.",
  },
  {
    title: "Telegram-native funnel",
    titleRu: "Воронка внутри Telegram",
    body: "A Mini App layer that can later connect to Bot API, webhooks, CRM, or Google Sheets.",
    bodyRu:
      "Mini App-слой, который позже можно связать с Bot API, вебхуками, CRM или Google Sheets.",
  },
  {
    title: "Demand testing",
    titleRu: "Тест спроса",
    body: "Brands can see which city, style profile, event, and product concept gets warm signals.",
    bodyRu:
      "Бренд видит, какой город, профиль стиля, событие и концепт продукта дают теплые сигналы.",
  },
];

export default function Home() {
  const { pick } = useLanguage();

  return (
    <div className="space-y-6">
      <HeroSection />

      <section className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr]">
        {valueCards.map((card, index) => (
          <article
            key={card.title}
            className={`rounded-[24px] border p-4 ${
              index === 1
                ? "border-[#78e3ff]/30 bg-[#78e3ff]/10"
                : "border-white/10 bg-white/[0.05]"
            }`}
          >
            <p className="font-mono text-xs font-black text-zinc-500">
              0{index + 1}
            </p>
            <h2 className="mt-3 text-2xl font-black leading-none">
              {pick(card.title, card.titleRu)}
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-300">
              {pick(card.body, card.bodyRu)}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <MeetupCard meetup={meetups[0]} />
        <DropCard drop={drops[0]} />
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase text-[#c8ff3d]">
              {pick("Perks preview", "Превью привилегий")}
            </p>
            <h2 className="mt-2 text-3xl font-black leading-none">
              {pick(
                "Loyalty that gives reasons to return",
                "Лояльность, к которой хочется возвращаться",
              )}
            </h2>
          </div>
          <Link
            href="/club"
            className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-black text-zinc-200 transition duration-200 active:scale-[0.98]"
          >
            {pick("Club profile", "Профиль клуба")}
          </Link>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {perks.slice(0, 4).map((perk) => (
            <PerkCard key={perk.id} perk={perk} />
          ))}
        </div>
      </section>
    </div>
  );
}
