"use client";

import { DropCard } from "@/components/DropCard";
import { drops } from "@/data/drops";
import { useLanguage } from "@/hooks/useLanguage";

export default function DropsPage() {
  const { pick } = useLanguage();

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5">
        <p className="text-xs font-black uppercase text-[#78e3ff]">
          {pick("Drop testing", "Тест дропов")}
        </p>
        <h1 className="mt-2 text-4xl font-black leading-none">
          {pick(
            "Limited capsules with early access mechanics",
            "Лимитированные капсулы с механикой раннего доступа",
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300">
          {pick(
            "Every interest tap becomes a warm demand signal before stock, colorways, or launch timing are finalized.",
            "Каждое нажатие интереса становится теплым сигналом спроса до финального тиража, расцветок и даты запуска.",
          )}
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {drops.map((drop) => (
          <DropCard key={drop.id} drop={drop} />
        ))}
      </div>
    </div>
  );
}
