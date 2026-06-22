import type { AdminMetric } from "./types";

export const adminMetrics: AdminMetric[] = [
  {
    id: "members",
    label: "Total members",
    labelRu: "Всего участников",
    value: "1,284",
    delta: "+18.4%",
    caption: "Mock community size after three campaign weeks.",
    captionRu: "Тестовый размер сообщества после трех недель кампании.",
  },
  {
    id: "onboarding",
    label: "Onboarding completions",
    labelRu: "Завершили онбординг",
    value: "72.6%",
    delta: "+9.1%",
    caption: "Members who finished style profiling.",
    captionRu: "Участники, которые прошли определение стиля.",
  },
  {
    id: "meetup-interest",
    label: "Meetup interest",
    labelRu: "Интерес к встречам",
    value: "438",
    delta: "+64",
    caption: "Warm attendance signals across upcoming events.",
    captionRu: "Теплые сигналы посещения по будущим событиям.",
  },
  {
    id: "drop-interest",
    label: "Drop interest",
    labelRu: "Интерес к дропам",
    value: "691",
    delta: "+112",
    caption: "Demand captured before production or public launch.",
    captionRu: "Спрос собран до производства или публичного запуска.",
  },
  {
    id: "referrals",
    label: "Referral invites",
    labelRu: "Реферальные приглашения",
    value: "319",
    delta: "+41",
    caption: "Member-driven growth from private invite links.",
    captionRu: "Рост через приватные ссылки-приглашения от участников.",
  },
  {
    id: "warm-leads",
    label: "Estimated warm leads",
    labelRu: "Оценка теплых лидов",
    value: "546",
    delta: "+23.7%",
    caption: "Members with profile, drop, and meetup signals.",
    captionRu: "Участники с профилем, сигналами по дропам и встречам.",
  },
];

export const adminInsights = {
  topCity: "Moscow",
  topCityRu: "Москва",
  mostPopularStyle: "Utility Runner",
  mostPopularStyleRu: "Городской утилитарист",
  mostWantedDrop: "Club Mark Hoodie",
  mostWantedDropRu: "Club Mark Hoodie",
  strongestFunnel: "Style quiz -> drop waitlist -> invite reward",
  strongestFunnelRu: "Тест стиля -> лист ожидания дропа -> награда за приглашение",
};
