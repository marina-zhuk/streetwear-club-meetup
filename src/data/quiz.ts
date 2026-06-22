import type { QuizQuestion, StyleProfile } from "./types";

export const styleInterests = [
  { label: "Archive denim", labelRu: "Архивный деним" },
  { label: "Technical outerwear", labelRu: "Технологичная верхняя одежда" },
  { label: "Graphic tees", labelRu: "Футболки с графикой" },
  { label: "Luxury basics", labelRu: "Премиальная база" },
  { label: "Skate silhouettes", labelRu: "Скейтовые силуэты" },
  { label: "Sneaker drops", labelRu: "Дропы кроссовок" },
  { label: "Utility bags", labelRu: "Утилитарные сумки" },
  { label: "Local designer collabs", labelRu: "Коллабы с локальными дизайнерами" },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: "weekend-uniform",
    question: "What is your weekend uniform?",
    questionRu: "Какой у тебя образ на выходные?",
    options: [
      {
        id: "washed-denim",
        label: "Washed denim, old tee, rare sneakers",
        labelRu: "Выстиранный деним, старая футболка, редкие кроссовки",
        styleTag: "archive",
      },
      {
        id: "shell-layer",
        label: "Shell jacket, cargos, functional details",
        labelRu: "Мембранная куртка, карго, функциональные детали",
        styleTag: "technical",
      },
      {
        id: "clean-fit",
        label: "Clean black layers and sharp proportions",
        labelRu: "Чистые черные слои и точные пропорции",
        styleTag: "minimal",
      },
      {
        id: "big-print",
        label: "Oversized graphics and loud accessories",
        labelRu: "Оверсайз-графика и заметные аксессуары",
        styleTag: "graphic",
      },
    ],
  },
  {
    id: "drop-trigger",
    question: "What makes you join a drop waitlist?",
    questionRu: "Что заставляет тебя записаться в лист ожидания дропа?",
    options: [
      {
        id: "fabric-story",
        label: "Fabric story and garment construction",
        labelRu: "История ткани и конструкция вещи",
        styleTag: "luxury",
      },
      {
        id: "limited-piece",
        label: "Small batch with numbered pieces",
        labelRu: "Маленький тираж с номерными вещами",
        styleTag: "archive",
      },
      {
        id: "utility",
        label: "Real utility I can wear every day",
        labelRu: "Настоящая практичность на каждый день",
        styleTag: "technical",
      },
      {
        id: "print",
        label: "Graphic identity that people notice",
        labelRu: "Графическая айдентика, которую замечают",
        styleTag: "graphic",
      },
    ],
  },
  {
    id: "meetup-role",
    question: "At a meetup you are usually there to...",
    questionRu: "На встречу ты обычно приходишь, чтобы...",
    options: [
      {
        id: "trade",
        label: "Trade references and rare finds",
        labelRu: "Обмениваться референсами и редкими находками",
        styleTag: "archive",
      },
      {
        id: "shoot",
        label: "Shoot fits and test styling ideas",
        labelRu: "Снимать образы и тестировать идеи стилизации",
        styleTag: "graphic",
      },
      {
        id: "network",
        label: "Meet designers and brand teams",
        labelRu: "Знакомиться с дизайнерами и командами брендов",
        styleTag: "luxury",
      },
      {
        id: "skate",
        label: "Move around, skate, keep it practical",
        labelRu: "Двигаться, кататься, оставлять все практичным",
        styleTag: "skate",
      },
    ],
  },
  {
    id: "color-choice",
    question: "Pick the color system closest to your wardrobe.",
    questionRu: "Выбери цветовую систему, близкую к твоему гардеробу.",
    options: [
      {
        id: "black-graphite",
        label: "Black, graphite, one metal accent",
        labelRu: "Черный, графит, один металлический акцент",
        styleTag: "minimal",
      },
      {
        id: "washed-indigo",
        label: "Washed indigo, faded black, cream",
        labelRu: "Выстиранный индиго, выцветший черный, кремовый",
        styleTag: "archive",
      },
      {
        id: "safety-pop",
        label: "Charcoal with one safety-color hit",
        labelRu: "Графит с одним сигнальным цветовым акцентом",
        styleTag: "technical",
      },
      {
        id: "poster-color",
        label: "High-contrast poster colors",
        labelRu: "Контрастные постерные цвета",
        styleTag: "graphic",
      },
    ],
  },
  {
    id: "brand-signal",
    question: "What should a brand remember about you?",
    questionRu: "Что бренд должен запомнить о тебе?",
    options: [
      {
        id: "fit-detail",
        label: "I notice cut, weight, and details",
        labelRu: "Я замечаю крой, вес ткани и детали",
        styleTag: "luxury",
      },
      {
        id: "field-test",
        label: "I will field-test pieces in real life",
        labelRu: "Я буду проверять вещи в реальной городской жизни",
        styleTag: "technical",
      },
      {
        id: "community",
        label: "I bring friends into good communities",
        labelRu: "Я привожу друзей в сильные сообщества",
        styleTag: "skate",
      },
      {
        id: "visual",
        label: "I help a drop look strong in photos",
        labelRu: "Я помогаю дропу выглядеть сильнее на фото",
        styleTag: "graphic",
      },
    ],
  },
];

export const styleProfiles: Record<StyleProfile["id"], StyleProfile> = {
  archive: {
    id: "archive",
    title: "Archive Hunter",
    titleRu: "Охотник за архивом",
    description:
      "You respond to references, washes, provenance, and pieces that feel collected rather than mass produced.",
    descriptionRu:
      "Ты реагируешь на референсы, выцветание, происхождение вещи и ощущение коллекционной находки вместо массового тиража.",
    traits: ["rare denim", "vintage cues", "numbered drops"],
    traitsRu: ["редкий деним", "винтажные коды", "номерные дропы"],
  },
  technical: {
    id: "technical",
    title: "Utility Runner",
    titleRu: "Городской утилитарист",
    description:
      "You care about function, weather, pockets, hardware, and garments that survive a long city day.",
    descriptionRu:
      "Тебе важны функция, погода, карманы, фурнитура и вещи, которые выдерживают длинный городской день.",
    traits: ["outerwear", "cargos", "modular details"],
    traitsRu: ["верхняя одежда", "карго", "модульные детали"],
  },
  minimal: {
    id: "minimal",
    title: "Sharp Minimalist",
    titleRu: "Точный минималист",
    description:
      "You prefer restraint, precise proportions, clean layers, and pieces that feel expensive without shouting.",
    descriptionRu:
      "Ты выбираешь сдержанность, точные пропорции, чистые слои и вещи, которые выглядят дорого без шума.",
    traits: ["monochrome", "clean cuts", "quiet details"],
    traitsRu: ["монохром", "чистый крой", "тихие детали"],
  },
  graphic: {
    id: "graphic",
    title: "Poster Fit Maker",
    titleRu: "Автор постерных образов",
    description:
      "You bring visual energy: strong prints, campaign colors, and outfits that look good in motion and photos.",
    descriptionRu:
      "Ты приносишь визуальную энергию: сильные принты, кампейн-цвета и образы, которые работают в движении и на фото.",
    traits: ["graphics", "contrast", "creator energy"],
    traitsRu: ["графика", "контраст", "энергия создателя"],
  },
  luxury: {
    id: "luxury",
    title: "Material Purist",
    titleRu: "Пурист материалов",
    description:
      "You read fabric, finish, and silhouette first. You want elevated basics with a clear reason to exist.",
    descriptionRu:
      "Сначала ты читаешь ткань, отделку и силуэт. Тебе нужна премиальная база с понятной причиной существовать.",
    traits: ["materials", "fit precision", "limited basics"],
    traitsRu: ["материалы", "точность посадки", "лимитированная база"],
  },
  skate: {
    id: "skate",
    title: "Community Skater",
    titleRu: "Скейтер сообщества",
    description:
      "You value movement, friends, local spots, and brands that feel connected to real culture.",
    descriptionRu:
      "Тебе важны движение, друзья, локальные точки и бренды, которые связаны с реальной культурой.",
    traits: ["loose fits", "community", "daily wear"],
    traitsRu: ["свободные силуэты", "сообщество", "вещи на каждый день"],
  },
};
