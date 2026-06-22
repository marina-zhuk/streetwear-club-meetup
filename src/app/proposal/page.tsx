"use client";

import Link from "next/link";
import { ProposalSection } from "@/components/ProposalSection";
import { useLanguage } from "@/hooks/useLanguage";

const sections = [
  {
    eyebrow: "Community growth",
    eyebrowRu: "Рост сообщества",
    title: "A private club turns attention into owned audience",
    titleRu: "Приватный клуб превращает внимание в собственную аудиторию",
    body: "Instead of sending every campaign click to a generic storefront, the brand captures members inside a Telegram-native experience.",
    bodyRu:
      "Вместо того чтобы вести каждый клик кампании в обычный магазин, бренд собирает участников внутри Telegram Mini App.",
    points: [
      "Collect nickname, city, style interests, referrals, and engagement signals.",
      "Segment people by style profile, city, meetup intent, and drop interest.",
      "Keep the experience lightweight enough for a first paid MVP.",
    ],
    pointsRu: [
      "Собирать никнейм, город, интересы в стиле, приглашения и сигналы вовлеченности.",
      "Сегментировать людей по профилю стиля, городу, интересу к встречам и дропам.",
      "Оставить продукт достаточно легким для первого платного MVP.",
    ],
    accent: "lime" as const,
  },
  {
    eyebrow: "Demand testing",
    eyebrowRu: "Тест спроса",
    title: "Drops can be validated before production pressure",
    titleRu: "Дропы можно проверить до давления производства",
    body: "The drop surface lets a brand test which silhouettes, price bands, and stories attract warm intent before manufacturing decisions.",
    bodyRu:
      "Экран дропов помогает бренду проверить, какие силуэты, ценовые диапазоны и истории собирают теплый интерес до производственных решений.",
    points: [
      "Measure interest by product concept and member profile.",
      "Use early access as a loyalty mechanic, not a real payment flow.",
      "Feed warm leads into future CRM, Sheets, or backend services.",
    ],
    pointsRu: [
      "Измерять интерес по концепту продукта и профилю участника.",
      "Использовать ранний доступ как механику лояльности, а не реальный платежный сценарий.",
      "Передавать теплых лидов в будущую CRM, Google Sheets или backend-сервисы.",
    ],
    accent: "cyan" as const,
  },
  {
    eyebrow: "Event engine",
    eyebrowRu: "Движок событий",
    title: "Meetups become measurable acquisition moments",
    titleRu: "Встречи становятся измеримым каналом привлечения",
    body: "Streetwear communities often grow offline. This app gives the brand a clean way to track RSVP-style intent and follow-up opportunities.",
    bodyRu:
      "Streetwear-сообщества часто растут офлайн. Это приложение дает бренду понятный способ отслеживать намерение прийти и возможности для последующей коммуникации.",
    points: [
      "See city-level interest before booking spaces.",
      "Reward members for saving events and inviting friends.",
      "Use the Mini App as a bridge between Telegram, pop-ups, and drops.",
    ],
    pointsRu: [
      "Видеть интерес по городам до бронирования площадки.",
      "Награждать участников за сохранение событий и приглашение друзей.",
      "Использовать Mini App как мост между Telegram, поп-апами и дропами.",
    ],
    accent: "red" as const,
  },
  {
    eyebrow: "Commercial MVP",
    eyebrowRu: "Коммерческий MVP",
    title: "Built for portfolio now and client adaptation later",
    titleRu: "Готово для портфолио сейчас и адаптации под клиента позже",
    body: "The current version uses mock data and localStorage. The structure is ready to extend with Bot API, webhooks, database, analytics, or Google Sheets.",
    bodyRu:
      "Текущая версия использует тестовые данные и localStorage. Структуру можно расширить через Bot API, вебхуки, базу данных, аналитику или Google Sheets.",
    points: [
      "No real payments, no database, and no copyrighted brand assets.",
      "Telegram bot token stays server-side only when integrations are added.",
      "Vercel deploy works as a client-ready demo surface.",
    ],
    pointsRu: [
      "Без реальных платежей, базы данных и чужих брендовых ассетов.",
      "Токен Telegram-бота остается только на серверной стороне при добавлении интеграций.",
      "Деплой на Vercel работает как демо-поверхность для клиента.",
    ],
    accent: "lime" as const,
  },
];

export default function ProposalPage() {
  const { pick } = useLanguage();

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5">
        <p className="text-xs font-black uppercase text-[#c8ff3d]">
          {pick("Business case", "Польза для бизнеса")}
        </p>
        <h1 className="mt-2 text-4xl font-black leading-none">
          {pick(
            "What Streetwear Club gives a fashion brand",
            "Что Streetwear Club дает модному бренду",
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300">
          {pick(
            "A compact Mini App funnel for lead collection, loyalty, audience insight, drop testing, event attendance, referrals, and repeat demand.",
            "Компактная Mini App-воронка для сбора лидов, лояльности, инсайтов аудитории, теста дропов, посещаемости событий, приглашений и повторного спроса.",
          )}
        </p>
        <Link
          href="/onboarding"
          className="mt-5 inline-flex rounded-2xl bg-[#c8ff3d] px-5 py-3 text-sm font-black text-[#101010] transition duration-200 active:scale-[0.98]"
        >
          {pick("Try member flow", "Попробовать путь участника")}
        </Link>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {sections.map((section) => (
          <ProposalSection key={section.title} {...section} />
        ))}
      </div>
    </div>
  );
}
