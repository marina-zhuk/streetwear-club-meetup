"use client";

import { useClubState } from "@/hooks/useClubState";
import { useLanguage } from "@/hooks/useLanguage";

export function ReferralBox() {
  const { member, referralCount, inviteCopied, copyInvite, addMockInvite } =
    useClubState();
  const { pick } = useLanguage();
  const inviteName =
    member?.nickname ?? pick("Streetwear Club member", "Участник Streetwear Club");
  const inviteText = pick(
    `${inviteName} invited you to Streetwear Club: private meetups, drop access, and loyalty perks.`,
    `${inviteName} приглашает тебя в Streetwear Club: закрытые встречи, доступ к дропам и бонусы клуба.`,
  );

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <p className="text-xs font-black uppercase text-[#c8ff3d]">
        {pick("Referral loop", "Реферальная механика")}
      </p>
      <h2 className="mt-2 text-4xl font-black leading-none">
        {pick("Invite friends into the club", "Приглашай друзей в клуб")}
      </h2>
      <p className="mt-4 rounded-3xl border border-white/10 bg-black/30 p-4 text-sm leading-6 text-zinc-200">
        {inviteText}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={copyInvite}
          className="rounded-2xl bg-[#c8ff3d] px-4 py-4 text-sm font-black text-[#101010] transition duration-200 active:scale-[0.98]"
        >
          {inviteCopied
            ? pick("Invite copied", "Приглашение скопировано")
            : pick("Copy invite", "Скопировать приглашение")}
        </button>
        <button
          type="button"
          onClick={addMockInvite}
          className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-sm font-black text-white transition duration-200 active:scale-[0.98]"
        >
          {pick("Add mock invite", "Добавить тестовое приглашение")}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-[0.8fr_1.2fr] gap-3">
        <div className="rounded-3xl border border-white/10 bg-black/30 p-4">
          <p className="font-mono text-5xl font-black">{referralCount}</p>
          <p className="text-xs font-bold uppercase text-zinc-500">
            {pick("invites sent", "приглашений отправлено")}
          </p>
        </div>
        <div className="rounded-3xl border border-[#ff5148]/30 bg-[#ff5148]/10 p-4">
          <p className="text-sm font-black text-[#ff8b85]">
            {pick("Reward mechanics", "Механика наград")}
          </p>
          <p className="mt-2 text-sm leading-6 text-zinc-300">
            {pick(
              "Each invite adds 50 points in this MVP and helps brands identify community builders before private drops or events.",
              "Каждое приглашение добавляет 50 баллов в этом MVP и помогает бренду находить участников, которые реально растят сообщество.",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
