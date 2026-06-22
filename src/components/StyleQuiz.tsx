"use client";

import { useState } from "react";
import { quizQuestions, styleProfiles } from "@/data/quiz";
import type { StyleTag } from "@/data/types";
import { useClubState } from "@/hooks/useClubState";
import { useLanguage } from "@/hooks/useLanguage";

export function StyleQuiz() {
  const { quizResult, completeQuiz } = useClubState();
  const { pick } = useLanguage();
  const [answers, setAnswers] = useState<Record<string, StyleTag>>(
    quizResult?.answers ?? {},
  );
  const [error, setError] = useState("");

  const answeredCount = Object.keys(answers).length;
  const complete = answeredCount === quizQuestions.length;

  function handleComplete() {
    if (!complete) {
      setError(
        pick(
          "Answer every question to calculate the style profile.",
          "Ответь на все вопросы, чтобы собрать профиль стиля.",
        ),
      );
      return;
    }

    completeQuiz(answers);
    setError("");
  }

  return (
    <section className="rounded-[28px] border border-white/10 bg-[#111214] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase text-[#78e3ff]">
            {pick("Style quiz", "Тест стиля")}
          </p>
          <h2 className="mt-2 text-3xl font-black leading-none">
            {pick("Build the style profile", "Собери профиль стиля")}
          </h2>
        </div>
        <span className="font-mono text-sm font-black text-zinc-400">
          {answeredCount}/{quizQuestions.length}
        </span>
      </div>

      <div className="mt-6 space-y-5">
        {quizQuestions.map((question, index) => (
          <fieldset
            key={question.id}
            className="rounded-3xl border border-white/10 bg-black/25 p-4"
          >
            <legend className="px-1 text-sm font-black text-white">
              {index + 1}. {pick(question.question, question.questionRu)}
            </legend>
            <div className="mt-4 grid gap-2">
              {question.options.map((option) => {
                const active = answers[question.id] === option.styleTag;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      setAnswers((current) => ({
                        ...current,
                        [question.id]: option.styleTag,
                      }))
                    }
                    className={`rounded-2xl border px-4 py-3 text-left text-sm font-bold transition duration-200 active:scale-[0.98] ${
                      active
                        ? "border-[#78e3ff] bg-[#78e3ff] text-[#101010]"
                        : "border-white/10 bg-white/[0.04] text-zinc-300"
                    }`}
                  >
                    {pick(option.label, option.labelRu)}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {error ? (
        <p className="mt-4 rounded-2xl border border-[#ff5148]/30 bg-[#ff5148]/10 px-4 py-3 text-sm font-bold text-[#ff8b85]">
          {error}
        </p>
      ) : null}

      <button
        type="button"
        onClick={handleComplete}
        className="mt-5 w-full rounded-2xl bg-[#78e3ff] px-5 py-4 text-base font-black text-[#101010] transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
        disabled={!complete}
      >
        {pick(
          "Complete quiz and collect 180 points",
          "Завершить тест и получить 180 баллов",
        )}
      </button>

      {quizResult ? (
        <div className="mt-5 rounded-3xl border border-[#c8ff3d]/30 bg-[#c8ff3d]/10 p-4">
          <p className="text-xs font-black uppercase text-[#c8ff3d]">
            {pick("Current result", "Текущий результат")}
          </p>
          <h3 className="mt-2 text-2xl font-black">
            {pick(quizResult.profile.title, quizResult.profile.titleRu)}
          </h3>
          <p className="mt-2 text-sm leading-6 text-zinc-300">
            {pick(
              quizResult.profile.description,
              quizResult.profile.descriptionRu,
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(pick(
              quizResult.profile.traits.join("|"),
              quizResult.profile.traitsRu.join("|"),
            )
              .split("|")
              .filter(Boolean)
            ).map((trait) => (
              <span
                key={trait}
                className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-bold text-zinc-300"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      ) : complete ? (
        <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-xs font-black uppercase text-zinc-500">
            {pick("Preview profile", "Предпросмотр профиля")}
          </p>
          <p className="mt-2 text-lg font-black">
            {pick(
              styleProfiles[Object.values(answers)[0] ?? "technical"].title,
              styleProfiles[Object.values(answers)[0] ?? "technical"].titleRu,
            )}
          </p>
        </div>
      ) : null}
    </section>
  );
}
