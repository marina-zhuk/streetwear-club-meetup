"use client";

import { useLanguage } from "@/hooks/useLanguage";

export function LanguageToggle() {
  const { locale, setLocale, pick } = useLanguage();

  return (
    <div
      aria-label={pick("Language switcher", "Переключатель языка")}
      className="grid grid-cols-2 rounded-full border border-white/15 bg-black/40 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
    >
      {(["ru", "en"] as const).map((item) => {
        const active = locale === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => setLocale(item)}
            className={`min-w-10 rounded-full px-3 py-2 text-xs font-black uppercase tracking-[0.08em] transition duration-200 active:scale-[0.96] ${
              active
                ? "bg-[#c8ff3d] text-[#101010] shadow-[0_8px_24px_rgba(200,255,61,0.18)]"
                : "text-zinc-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}
