"use client";

import { AdminMetricCard } from "@/components/AdminMetricCard";
import { adminInsights, adminMetrics } from "@/data/adminMetrics";
import { useLanguage } from "@/hooks/useLanguage";

export default function AdminPage() {
  const { pick } = useLanguage();
  const insights = [
    ["Top city", "Топ город", adminInsights.topCity, adminInsights.topCityRu],
    [
      "Most popular style",
      "Самый популярный стиль",
      adminInsights.mostPopularStyle,
      adminInsights.mostPopularStyleRu,
    ],
    [
      "Most wanted drop",
      "Самый желанный дроп",
      adminInsights.mostWantedDrop,
      adminInsights.mostWantedDropRu,
    ],
    [
      "Strongest funnel",
      "Самая сильная воронка",
      adminInsights.strongestFunnel,
      adminInsights.strongestFunnelRu,
    ],
  ];

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5">
        <p className="text-xs font-black uppercase text-[#ff8b85]">
          {pick("Owner dashboard", "Панель бренда")}
        </p>
        <h1 className="mt-2 text-4xl font-black leading-none">
          {pick(
            "Signals a brand can use before the next drop",
            "Сигналы, которые бренд использует до следующего дропа",
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300">
          {pick(
            "Mock metrics show how the same Mini App can become a lightweight CRM, demand test, referral dashboard, and event planning surface.",
            "Тестовые метрики показывают, как Mini App превращается в легкую CRM, тест спроса, реферальную панель и инструмент планирования событий.",
          )}
        </p>
      </section>

      <section className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {adminMetrics.map((metric) => (
          <AdminMetricCard key={metric.id} metric={metric} />
        ))}
      </section>

      <section className="grid gap-3 lg:grid-cols-4">
        {insights.map(([label, labelRu, value, valueRu]) => (
          <article
            key={label}
            className="rounded-[24px] border border-[#c8ff3d]/25 bg-[#c8ff3d]/10 p-4"
          >
            <p className="text-xs font-black uppercase text-[#c8ff3d]">
              {pick(label, labelRu)}
            </p>
            <p className="mt-3 text-xl font-black leading-tight">
              {pick(value, valueRu)}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
