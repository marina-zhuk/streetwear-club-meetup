"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BottomNav } from "./BottomNav";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "@/hooks/useLanguage";

const quickLinks = [
  { href: "/admin", label: "Owner dashboard", labelRu: "Панель бренда" },
  { href: "/proposal", label: "Client proposal", labelRu: "Для клиента" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { pick } = useLanguage();
  const title = process.env.NEXT_PUBLIC_PUBLIC_APP_TITLE ?? "Streetwear Club";

  return (
    <div className="min-h-[100dvh] bg-[#070707] text-zinc-50">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_0%,rgba(230,57,53,0.24),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(190,255,53,0.15),transparent_28%),linear-gradient(180deg,#070707_0%,#111111_52%,#070707_100%)]" />
      <div className="fixed inset-0 pointer-events-none opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:48px_48px]" />

      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[480px] flex-col border-x border-white/10 bg-[#0b0b0c]/88 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl lg:max-w-[1120px]">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#09090a]/88 px-4 py-3 backdrop-blur-xl sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="group flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-2xl border border-white/15 bg-white text-sm font-black text-[#101010] transition-transform duration-200 group-active:scale-[0.98]">
                SC
              </span>
              <span>
                <span className="block text-[11px] font-semibold uppercase text-[#c8ff3d]">
                  {pick("Telegram Mini App", "Telegram Mini App")}
                </span>
                <span className="block text-base font-black leading-tight">
                  {title}
                </span>
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <nav className="hidden items-center gap-2 sm:flex">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full border px-3 py-2 text-xs font-bold transition duration-200 active:scale-[0.98] ${
                    pathname === link.href
                      ? "border-[#c8ff3d] bg-[#c8ff3d] text-[#101010]"
                      : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/25"
                  }`}
                >
                  {pick(link.label, link.labelRu)}
                </Link>
              ))}
              </nav>
              <LanguageToggle />
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 pb-28 pt-4 sm:px-6 lg:px-8">
          {children}
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
