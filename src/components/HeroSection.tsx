"use client";

import Image from "next/image";
import Link from "next/link";
import { drops } from "@/data/drops";
import { meetups } from "@/data/meetups";
import { useLanguage } from "@/hooks/useLanguage";

export function HeroSection() {
  const { pick } = useLanguage();
  const featuredMeetup = meetups[0];
  const featuredDrop = drops[0];

  return (
    <section className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch">
      <div className="relative min-h-[540px] overflow-hidden rounded-[28px] border border-white/10 bg-[#161616] shadow-[0_24px_70px_rgba(0,0,0,0.38)]">
        <Image
          src="/streetwear-meetup-hero.png"
          alt="Streetwear community meetup campaign"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 540px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,.15)_0%,rgba(7,7,7,.48)_46%,rgba(7,7,7,.94)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <div className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-bold uppercase text-white backdrop-blur">
            {pick(
              "Private community layer for fashion brands",
              "Приватный слой сообщества для модных брендов",
            )}
          </div>
          <h1 className="max-w-[10ch] text-5xl font-black leading-[0.92] text-white sm:text-6xl">
            Streetwear Club
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-200">
            {pick(
              "A Telegram Mini App style club for meetups, drops, loyalty, referrals, and audience signals before a brand spends on production.",
              "Клуб в формате Telegram Mini App для встреч, дропов, лояльности, приглашений и сигналов аудитории до затрат бренда на производство.",
            )}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link
              href="/onboarding"
              className="rounded-2xl bg-[#c8ff3d] px-4 py-3 text-center text-sm font-black text-[#101010] transition duration-200 active:scale-[0.98]"
            >
              {pick("Join club", "Вступить")}
            </Link>
            <Link
              href="/proposal"
              className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-center text-sm font-black text-white backdrop-blur transition duration-200 active:scale-[0.98]"
            >
              {pick("Business value", "Ценность для бренда")}
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        <article className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <p className="text-xs font-black uppercase text-[#ff5148]">
            {pick("Featured meetup", "Главная встреча")}
          </p>
          <h2 className="mt-4 text-3xl font-black leading-none text-white">
            {pick(featuredMeetup.title, featuredMeetup.titleRu)}
          </h2>
          <p className="mt-3 text-sm leading-6 text-zinc-300">
            {pick(featuredMeetup.description, featuredMeetup.descriptionRu)}
          </p>
          <div className="mt-5 grid grid-cols-3 gap-2 text-xs">
            <span className="rounded-2xl border border-white/10 bg-black/30 p-3">
              <b className="block text-white">
                {pick(featuredMeetup.city, featuredMeetup.cityRu)}
              </b>
              <span className="text-zinc-500">{pick("city", "город")}</span>
            </span>
            <span className="rounded-2xl border border-white/10 bg-black/30 p-3">
              <b className="block text-white">
                {pick(featuredMeetup.date, featuredMeetup.dateRu)}
              </b>
              <span className="text-zinc-500">{pick("date", "дата")}</span>
            </span>
            <span className="rounded-2xl border border-white/10 bg-black/30 p-3">
              <b className="block text-white">{featuredMeetup.spotsLeft}</b>
              <span className="text-zinc-500">{pick("spots", "мест")}</span>
            </span>
          </div>
        </article>

        <article className="rounded-[28px] border border-[#c8ff3d]/30 bg-[#c8ff3d] p-5 text-[#101010] shadow-[0_20px_60px_rgba(200,255,61,0.12)]">
          <p className="text-xs font-black uppercase">
            {pick("Featured drop", "Главный дроп")}
          </p>
          <h2 className="mt-4 text-3xl font-black leading-none">
            {pick(featuredDrop.name, featuredDrop.nameRu)}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#222]">
            {pick(featuredDrop.description, featuredDrop.descriptionRu)}
          </p>
          <div className="mt-5 flex items-end justify-between border-t border-black/15 pt-4">
            <div>
              <p className="font-mono text-3xl font-black">
                {featuredDrop.heatScore}
              </p>
              <p className="text-xs font-bold uppercase">
                {pick("heat score", "оценка интереса")}
              </p>
            </div>
            <Link
              href="/drops"
              className="rounded-full bg-[#101010] px-4 py-3 text-sm font-black text-white transition duration-200 active:scale-[0.98]"
            >
              {pick("View drops", "Смотреть дропы")}
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
