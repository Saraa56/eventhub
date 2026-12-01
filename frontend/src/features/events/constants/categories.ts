export const EVENT_CATEGORIES = [
    "Corporativo",
    "Música",
    "Arte & Cultura",
    "Moda & Belleza",
    "Entretenimiento",
    "Beneficencia"
] as const;

export const ALL_CATEGORIES = [
    "Todos",
    ...EVENT_CATEGORIES
] as const;

export type EventCategory =
    typeof EVENT_CATEGORIES[number];