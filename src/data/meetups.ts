import type { Meetup } from "./types";

export const meetups: Meetup[] = [
  {
    id: "warehouse-fit-check",
    title: "Warehouse Fit Check",
    titleRu: "Фит-чек в складском дворе",
    city: "Moscow",
    cityRu: "Москва",
    venue: "Red October Studio Yard",
    venueRu: "Двор студии на Красном Октябре",
    date: "July 12",
    dateRu: "12 июля",
    time: "19:30",
    capacity: 80,
    spotsLeft: 17,
    description:
      "Private outfit review, creator photos, and first look at the next capsule before public announcement.",
    descriptionRu:
      "Закрытый разбор образов, фото для создателей и первый показ следующей капсулы до публичного анонса.",
    tags: ["fit check", "creator photos", "capsule preview"],
    tagsRu: ["разбор образов", "фото для создателей", "превью капсулы"],
    accent: "red",
  },
  {
    id: "sneaker-swap-night",
    title: "Sneaker Swap Night",
    titleRu: "Вечер обмена кроссовками",
    city: "Saint Petersburg",
    cityRu: "Санкт-Петербург",
    venue: "Port 12 Gallery",
    venueRu: "Галерея Port 12",
    date: "July 19",
    dateRu: "19 июля",
    time: "18:00",
    capacity: 64,
    spotsLeft: 22,
    description:
      "Community exchange for collectors, stylists, and small labels with a curated repair booth.",
    descriptionRu:
      "Комьюнити-обмен для коллекционеров, стилистов и локальных марок с аккуратно собранной зоной ремонта.",
    tags: ["sneakers", "swap", "repair booth"],
    tagsRu: ["кроссовки", "обмен", "зона ремонта"],
    accent: "lime",
  },
  {
    id: "afterhours-lookbook",
    title: "Afterhours Lookbook Shoot",
    titleRu: "Ночная съемка лукбука",
    city: "Moscow",
    cityRu: "Москва",
    venue: "Metro Line Studio",
    venueRu: "Студия Metro Line",
    date: "August 2",
    dateRu: "2 августа",
    time: "21:00",
    capacity: 42,
    spotsLeft: 9,
    description:
      "Members help shape the next lookbook: styling wall, flash portraits, and drop voting.",
    descriptionRu:
      "Участники помогают собрать следующий лукбук: стена стилизации, быстрые портреты и голосование за дроп.",
    tags: ["lookbook", "drop voting", "night shoot"],
    tagsRu: ["лукбук", "голосование за дроп", "ночная съемка"],
    accent: "cyan",
  },
];
