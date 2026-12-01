
import { Link } from "react-router-dom";
import { ImageOff } from "lucide-react";

import type { Event } from "../../events/types/event.types";
import { getEventCapacity } from "../../events/utils/eventCapacity";

interface RecentEventsProps {
    events: Event[];
}

export default function RecentEvents({
    events
}: RecentEventsProps) {

    const recentEvents = events.slice(0, 4);

    return (
        <section className="overflow-hidden rounded-md border border-border bg-card">

            <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">

                <h2 className="text-sm font-medium text-foreground">
                    Mis eventos recientes
                </h2>

                <Link
                    to="/dashboard/events"
                    className="text-[11px] font-mono text-accent hover:text-foreground"
                >
                    Ver todos →
                </Link>

            </header>

            <div className="divide-y divide-border">

                {recentEvents.map((event) => {

                    const {
                        occupancy,
                        progressWidth
                    } = getEventCapacity(
                        event.participants,
                        event.capacity
                    );

                    return (
                        <Link
                            key={event.id}
                            to={`/events/${event.id}`}
                            className="flex items-center flex-wrap sm:flex-nowrap gap-3 px-5 py-3 hover:bg-muted/30 transition-colors"
                        >

                            {/* Imagen */}
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-muted">

                                {event.image ? (
                                    <img
                                        src={event.image}
                                        alt=""
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <ImageOff
                                        size={15}
                                        className="text-accent"
                                        aria-hidden="true"
                                    />
                                )}

                            </div>

                            {/* Información */}
                            <div className="flex-1 min-w-0">

                                <p className="truncate text-xs font-medium text-foreground">
                                    {event.title}
                                </p>

                                <p className="mt-1 text-[10px] font-mono text-accent/70">
                                    {event.date} · {event.city}
                                </p>

                            </div>

                            {/* Ocupación */}
                            <div className="w-16 shrink-0">

                                <p className="text-right text-xs font-mono text-accent">
                                    {occupancy.toFixed(0)}%
                                </p>

                                <div className="mt-1 h-1 overflow-hidden rounded-full bg-muted">

                                    <div
                                        className="h-full rounded-full bg-chart-2"
                                        style={{
                                            width: `${progressWidth}%`
                                        }}
                                    />

                                </div>

                            </div>

                            {/* Estado */}
                            <span className="rounded-sm border border-border bg-secondary px-2 py-1 text-[9px] font-mono text-accent">
                                {event.status}
                            </span>

                        </Link>
                    );
                })}

                {recentEvents.length === 0 && (
                    <p className="p-8 text-center text-sm text-accent">
                        No hay eventos para mostrar.
                    </p>
                )}

            </div>

        </section>
    );
}
