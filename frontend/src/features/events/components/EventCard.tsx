import type { Event } from "../types/event.types";
import { getEventCapacity } from "../utils/eventCapacity";

interface EventCardProps {
    event: Event;
}

export function EventCard({ event }: EventCardProps) {
    const {
    occupancy: percentage,
    progressWidth
} = getEventCapacity(
    event.participants,
    event.capacity
);

    return (
        <article className="overflow-hidden rounded-md border border-[#B5A89E]/20 bg-[#100605] text-[#F0EAE4]">

            {event.image ? (
                <img
                    src={event.image}
                    alt={event.title}
                    className="h-56 w-full object-cover"
                />
            ) : (
                <div className="h-56 w-full flex items-center justify-center bg-[#180C0D]">
                    <span className="text-sm text-[#B5A89E]">
                        Imagen no disponible
                    </span>
                </div>
            )}

            <div className="p-6">

                <div className="flex justify-between">
                    <span>{event.category}</span>
                    <span>{event.status}</span>
                </div>

                <h3 className="mt-4 text-2xl font-serif font-bold">
                    {event.title}
                </h3>

                <time className="mt-3 block">
                    {event.date} - {event.time}
                </time>

                <p className="mt-2">
                    {event.location}, {event.city}
                </p>

                <div className="mt-6">
                    <div className="flex justify-between">
                        <span>Participantes</span>

                        <span>
                            {event.participants} / {event.capacity}
                        </span>
                    </div>

                    <div className="mt-2 h-2 w-full rounded-full bg-[#351C1D]">
                        <div
                            className="h-full rounded-full bg-[#E07856]"
                            style={{ width: `${progressWidth}%` }}
                        />
                    </div>

                    <p className="mt-1 text-right text-sm">
                        {percentage.toFixed(0)}%
                    </p>
                </div>

            </div>
        </article>
    );
}