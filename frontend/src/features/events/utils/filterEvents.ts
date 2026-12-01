import type { Event } from "../types/event.types";

function normalizeText(text: string): string {
    return text
        .trim()
        .toLowerCase()
        .normalize("NFD") //Separa caracteres de sus marcas diacríticas
        .replace(/[\u0300-\u036f]/g, ""); //	Elimina esas marcas mediante una expresión regular
}

export function filterEvents(
    events: Event[],
    query: string,
    category: string
): Event[] {
    const searchTerm = normalizeText(query);

    return events.filter((event) => {
        const matchesQuery =
            normalizeText(event.title).includes(searchTerm) ||
            normalizeText(event.location).includes(searchTerm) ||
            normalizeText(event.city).includes(searchTerm);


        const matchesCategory =
            category === "Todos" ||
            event.category === category;

        return matchesQuery && matchesCategory;
    });
}