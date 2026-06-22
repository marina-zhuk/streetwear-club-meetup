"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/hooks/useLanguage";

const navItems = [
  { href: "/", label: "Home", labelRu: "Домой", mark: "H", markRu: "Д" },
  { href: "/onboarding", label: "Join", labelRu: "Вступить", mark: "J", markRu: "В" },
  { href: "/meetups", label: "Meet", labelRu: "Встречи", mark: "M", markRu: "С" },
  { href: "/drops", label: "Drops", labelRu: "Дропы", mark: "D", markRu: "Д" },
  { href: "/club", label: "Club", labelRu: "Клуб", mark: "C", markRu: "К" },
  { href: "/invite", label: "Invite", labelRu: "Зови", mark: "I", markRu: "З" },
];

export function BottomNav() {
  const pathname = usePathname();
  const { pick } = useLanguage();

  return (
    <nav className="fixed bottom-0 left-1/2 z-30 w-full max-w-[480px] -translate-x-1/2 border-t border-white/10 bg-[#080809]/94 px-3 pb-3 pt-2 backdrop-blur-xl lg:max-w-[1120px]">
      <div className="grid grid-cols-6 gap-1">
        {navItems.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl border text-[11px] font-bold transition duration-200 active:scale-[0.97] ${
                active
                  ? "border-[#c8ff3d] bg-[#c8ff3d] text-[#101010]"
                  : "border-transparent bg-white/[0.04] text-zinc-400 hover:bg-white/[0.08]"
              }`}
            >
              <span
                className={`grid size-6 place-items-center rounded-full text-[10px] ${
                  active ? "bg-[#101010] text-white" : "bg-white/10 text-zinc-200"
                }`}
              >
                {pick(item.mark, item.markRu)}
              </span>
              <span>{pick(item.label, item.labelRu)}</span>
            </Link>
          );
        })}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:hidden">
        <Link
          href="/admin"
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-center text-[11px] font-bold text-zinc-300 active:scale-[0.98]"
        >
          {pick("Admin", "Админ")}
        </Link>
        <Link
          href="/proposal"
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-center text-[11px] font-bold text-zinc-300 active:scale-[0.98]"
        >
          {pick("Proposal", "Клиенту")}
        </Link>
      </div>
    </nav>
  );
}
