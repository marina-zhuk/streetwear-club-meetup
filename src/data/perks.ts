import type { Perk } from "./types";

export const perks: Perk[] = [
  {
    id: "member-priority",
    title: "Priority RSVP",
    titleRu: "Приоритетная запись",
    description: "Get earlier meetup confirmation when spots are limited.",
    descriptionRu: "Получай подтверждение на встречу раньше, когда мест мало.",
    pointsRequired: 120,
    tier: "Starter",
    tierRu: "Старт",
  },
  {
    id: "drop-brief",
    title: "Drop Brief",
    titleRu: "Бриф по дропу",
    description: "See production notes and colorway polls before public launch.",
    descriptionRu:
      "Смотри заметки о производстве и голосования за расцветку до публичного запуска.",
    pointsRequired: 260,
    tier: "Insider",
    tierRu: "Инсайдер",
  },
  {
    id: "early-access",
    title: "Early Access Window",
    titleRu: "Окно раннего доступа",
    description: "Unlock the private buying window for limited capsule drops.",
    descriptionRu:
      "Открывай приватное окно покупки для лимитированных капсульных дропов.",
    pointsRequired: 360,
    tier: "Insider",
    tierRu: "Инсайдер",
  },
  {
    id: "styling-session",
    title: "Backstage Styling Session",
    titleRu: "Бэкстейдж-сессия со стилистом",
    description: "Join a small styling session before campaign shoots.",
    descriptionRu:
      "Попадай на камерную стилизацию перед кампейн-съемками.",
    pointsRequired: 520,
    tier: "Backstage",
    tierRu: "Бэкстейдж",
  },
];
