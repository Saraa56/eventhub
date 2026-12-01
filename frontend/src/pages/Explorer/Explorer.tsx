import { Filter } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import {
    ALL_CATEGORIES
} from "../../features/events/constants/categories";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

import { EventCard } from "../../features/events/components/EventCard";
import { events } from "../../features/events/data/events.mock";
import { filterEvents } from "../../features/events/utils/filterEvents";

export default function Explorer() {
    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get("q") ?? "";

    const requestedCategory = searchParams.get("category");

    const category =
        ALL_CATEGORIES.find(
            (item) => item === requestedCategory
        ) ?? "Todos";

    const filteredEvents = filterEvents(
        events,
        query,
        category

    );
    
    function handleQueryChange(value: string) {
    setSearchParams((previousParams) => {
        const params = new URLSearchParams(previousParams);

        if (value) {
            params.set("q", value);
        } else {
            params.delete("q");
        }

        return params;
        }, { replace: true });
    }

    function handleCategoryChange(value: string) {
        setSearchParams((previousParams) => {
            const params = new URLSearchParams(previousParams);

            if (value === "Todos") {
                params.delete("category");
            } else {
                params.set("category", value);
            }

            return params;
        });
    }

    function clearFilters() {
        setSearchParams((previousParams) => {
            const params = new URLSearchParams(previousParams);

            params.delete("q");
            params.delete("category");

            return params;
        });
    }

    return (
        <main className="min-h-screen bg-[#060203]">

            {/* Encabezado y buscador */}
            <section className="border-b border-[#5C2A2D]/20 bg-[#100608]/40 py-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">

                    <span className="text-xs font-mono uppercase tracking-widest text-[#B5A89E] mb-2 block">
                        Directorio
                    </span>

                    <h1 className="font-serif text-3xl text-[#F0EAE4] mb-6">
                        Explorar eventos
                    </h1>

                    <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">

                        <label
                            htmlFor="explorer-search"
                            className="sr-only"
                        >
                            Buscar eventos o ciudades
                        </label>

                        <Input
                            type="search"
                            id="explorer-search"
                            placeholder="Buscar eventos o ciudades..."
                            value={query}
                            onChange={(e) => handleQueryChange(e.target.value)}
                            className="!py-3"
                        />

                        <Button
                            id="search-explorer"
                            type="button"
                            variant="plano"
                            disabled
                            className="!px-4 !py-2 flex items-center justify-center gap-2 border border-[#5C2A2D]/40 rounded-md text-sm text-[#B5A89E]"
                        >
                            <Filter size={13} />
                            Filtros
                        </Button>

                    </div>
                </div>
            </section>

            {/* Categorías */}
            <section aria-label="Categorías de eventos">
                <div className="flex flex-wrap gap-2 max-w-7xl mx-auto px-4 sm:px-6 py-6">

                    {ALL_CATEGORIES.map((item, index) => (
                        <Button
                            key={item}
                            id={`category-${index}`}
                            type="button"
                            variant="plano"
                            rounded="md"
                            ariaPressed={category === item}
                            onClick={() => handleCategoryChange(item)}
                            className={`text-xs px-3 py-1.5 border font-mono tracking-wide ${
                                category === item
                                    ? "bg-[#351C1D] border-[#351C1D] text-[#F0EAE4]"
                                    : "bg-[#100608] border-[#5C2A2D]/40 text-[#B5A89E] hover:bg-[#351C1D]/50 hover:text-[#F0EAE4]"
                            }`}
                        >
                            {item}
                        </Button>
                    ))}

                </div>
            </section>

            {/* Resultados */}
            <section
                aria-label="Resultados de eventos"
                className="max-w-7xl mx-auto px-4 sm:px-6 pb-16"
            >

                <p
                    aria-live="polite"
                    className="text-xs font-mono text-[#B5A89E] mb-6"
                >
                    {filteredEvents.length} eventos encontrados
                </p>

                {filteredEvents.length > 0 ? (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {filteredEvents.map((event) => (
                            <EventCard
                                key={event.id}
                                event={event}
                            />
                        ))}

                    </div>

                ) : (

                    <div className="py-20 text-center">

                        <h2 className="font-serif text-xl text-[#F0EAE4]">
                            No encontramos eventos
                        </h2>

                        <p className="text-sm text-[#B5A89E] mt-2 mb-6">
                            Intenta cambiar los filtros o realizar otra búsqueda.
                        </p>

                        <Button
                            id="clear-filters"
                            type="button"
                            onClick={() => {
                                clearFilters();
                            }}
                        >
                            Limpiar filtros
                        </Button>

                    </div>

                )}

            </section>

        </main>
    );
}
