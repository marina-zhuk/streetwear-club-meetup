"use client";

import { JoinClubForm } from "@/components/JoinClubForm";
import { StyleQuiz } from "@/components/StyleQuiz";
import { useLanguage } from "@/hooks/useLanguage";

export default function OnboardingPage() {
  const { pick } = useLanguage();

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5">
        <p className="text-xs font-black uppercase text-[#c8ff3d]">
          {pick("Join flow", "Вступление в клуб")}
        </p>
        <h1 className="mt-2 text-4xl font-black leading-none">
          {pick(
            "Build a member profile brands can act on",
            "Собери профиль участника, с которым бренд может работать",
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300">
          {pick(
            "The MVP stores nickname, city, interests, style result, and points in localStorage so the demo behaves like a real Mini App session.",
            "MVP сохраняет никнейм, город, интересы, результат теста и баллы в localStorage, чтобы демо вело себя как реальная Mini App-сессия.",
          )}
        </p>
      </section>

      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <JoinClubForm />
        <StyleQuiz />
      </div>
    </div>
  );
}
