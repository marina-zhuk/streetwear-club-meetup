export type StyleTag =
  | "archive"
  | "technical"
  | "minimal"
  | "graphic"
  | "luxury"
  | "skate";

export type Meetup = {
  id: string;
  title: string;
  titleRu: string;
  city: string;
  cityRu: string;
  venue: string;
  venueRu: string;
  date: string;
  dateRu: string;
  time: string;
  capacity: number;
  spotsLeft: number;
  description: string;
  descriptionRu: string;
  tags: string[];
  tagsRu: string[];
  accent: "red" | "lime" | "cyan";
};

export type Drop = {
  id: string;
  name: string;
  nameRu: string;
  category: string;
  categoryRu: string;
  releaseDate: string;
  releaseDateRu: string;
  priceRange: string;
  status: "Preview" | "Waitlist" | "Early access";
  statusRu: "Превью" | "Лист ожидания" | "Ранний доступ";
  stockHint: string;
  stockHintRu: string;
  description: string;
  descriptionRu: string;
  tags: string[];
  tagsRu: string[];
  heatScore: number;
  earlyAccessPoints: number;
  accent: "red" | "lime" | "cyan";
};

export type Perk = {
  id: string;
  title: string;
  titleRu: string;
  description: string;
  descriptionRu: string;
  pointsRequired: number;
  tier: "Starter" | "Insider" | "Backstage";
  tierRu: "Старт" | "Инсайдер" | "Бэкстейдж";
};

export type QuizOption = {
  id: string;
  label: string;
  labelRu: string;
  styleTag: StyleTag;
};

export type QuizQuestion = {
  id: string;
  question: string;
  questionRu: string;
  options: QuizOption[];
};

export type StyleProfile = {
  id: StyleTag;
  title: string;
  titleRu: string;
  description: string;
  descriptionRu: string;
  traits: string[];
  traitsRu: string[];
};

export type AdminMetric = {
  id: string;
  label: string;
  labelRu: string;
  value: string;
  delta: string;
  caption: string;
  captionRu: string;
};
