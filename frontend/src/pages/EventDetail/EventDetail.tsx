
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    CalendarDays,
    Clock,
    MapPin,
    Globe,
    Users,
    Ticket,
    Mail,
    Phone
} from "lucide-react";

import Button from "../../components/ui/Button";
import { events } from "../../features/events/data/events.mock";
import { EventInfoCard } from "../../features/events/components/EventInfoCard";
import { getEventCapacity } from "../../features/events/utils/eventCapacity";

export default function EventDetail() {

    const { id } = useParams<"id">();

    const event = events.find((item) => item.id === id);

    if (!event) {
        return (
            <section className="min-h-[70vh] flex flex-col items-center justify-center bg-[#060203] text-[#F0EAE4] px-6 text-center">

                <span className="text-xs font-mono text-[#B5A89E]">
                    ERROR 404
                </span>

                <h1 className="font-serif text-3xl mt-4">
                    Evento no encontrado
                </h1>

                <Link
                    to="/explore"
                    className="mt-6 text-sm text-[#B5A89E] hover:text-[#F0EAE4]"
                >
                    Volver a explorar
                </Link>

            </section>
        );
    }

    const {
        occupancy,
        availableSpots,
        progressWidth
    } = getEventCapacity(
        event.participants,
        event.capacity
    );

const priceLabel = !event.price
    ? "Por confirmar"
    : event.price.amount === 0
        ? "Gratis"
        : new Intl.NumberFormat("es-MX", {
            style: "currency",
            currency: event.price.currency,
            currencyDisplay: "code",
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        }).format(event.price.amount);

    return (
        <section className="relative min-h-screen bg-[#060203] text-[#F0EAE4]">

            {/* Imagen de fondo */}
            <div
                className="absolute inset-x-0 top-0 h-[350px] md:h-[440px] overflow-hidden bg-[#180C0D]"
                aria-hidden="true"
            >

                {event.image && (
                    <img
                        src={event.image}
                        alt=""
                        className="w-full h-full object-cover object-center"
                    />
                )}

                <div className="absolute inset-0 bg-linear-to-b from-[#060203]/30 via-[#060203]/60 to-[#060203]" />

            </div>

            {/* Botón volver */}
            <div className="absolute top-6 left-4 z-10">

                <Link
                    to="/explore"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#B5A89E]/20 bg-[#060203]/60 px-3 py-2 text-xs font-mono text-[#B5A89E] hover:text-[#F0EAE4] transition-colors"
                >
                    <ArrowLeft size={13} />
                    Volver
                </Link>

            </div>

            {/* Contenido principal */}
            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-[230px] md:pt-[330px] pb-16">

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Columna principal */}
                    <article className="lg:col-span-2 min-w-0">

                        {/* Encabezado */}
                        <header>

                            <div className="flex items-center flex-wrap gap-3">

                                <span className="rounded-full bg-[#351C1D]/70 px-2 py-1 text-[10px] font-mono">
                                    {event.status}
                                </span>

                                <span className="text-xs font-mono tracking-wide text-[#B5A89E]">
                                    {event.category}
                                </span>

                            </div>

                            <h1 className="mt-3 text-3xl md:text-4xl font-serif font-bold">
                                {event.title}
                            </h1>

                            <p className="mt-2 text-sm text-[#B5A89E]">
                                Organizado por{" "}
                                <span className="text-[#F0EAE4]">
                                    {event.organizer}
                                </span>
                            </p>

                        </header>

                        {/* Tarjetas informativas */}
                        <section
                            aria-label="Información del evento"
                            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-6"
                        >

                            <EventInfoCard
                                icon={CalendarDays}
                                label="Fecha"
                                value={event.date}
                            />

                            <EventInfoCard
                                icon={Clock}
                                label="Hora"
                                value={event.time}
                            />

                            <EventInfoCard
                                icon={MapPin}
                                label="Lugar"
                                value={event.location}
                            />

                            <EventInfoCard
                                icon={Globe}
                                label="Ciudad"
                                value={event.city}
                            />

                            <EventInfoCard
                                icon={Users}
                                label="Capacidad"
                                value={`${event.capacity} personas`}
                            />

                            <EventInfoCard
                                icon={Ticket}
                                label="Precio"
                                value={priceLabel}
                            />

                        </section>

                        {/* Descripción */}
                        <section className="mt-6 rounded-sm border border-[#351C1D]/60 bg-[#100608] p-5">

                            <h2 className="text-sm font-semibold mb-3">
                                Descripción
                            </h2>

                            <p className="text-sm leading-relaxed text-[#B5A89E]">
                                {event.description}
                            </p>

                        </section>

                    </article>

                    {/* Panel de reserva */}
                    <aside
                        aria-label="Información de acceso"
                        className="self-start rounded-sm border border-[#351C1D]/60 bg-[#100608] p-5"
                    >

                        <p className="text-xs font-mono text-[#B5A89E] tracking-wide">
                            Precio de acceso
                        </p>

                        <h2 className="mt-2 text-2xl font-serif font-bold">
                            {priceLabel}
                        </h2>

                        {/* Ocupación */}
                        <div className="mt-5">

                            <div className="flex items-center justify-between text-xs font-mono text-[#B5A89E]">

                                <span>
                                    {event.participants} / {event.capacity}
                                </span>

                                <span>
                                    {occupancy.toFixed(0)}%
                                </span>

                            </div>

                            <div className="mt-2 h-1 w-full overflow-hidden rounded-sm bg-[#351C1D]">

                                <div
                                    className="h-full bg-[#96585A]"
                                    style={{
                                        width: `${progressWidth}%`
                                    }}
                                />

                            </div>

                            <p className="mt-2 text-xs font-mono text-[#B5A89E]">
                                {availableSpots} lugares disponibles
                            </p>

                        </div>

                        {/* Reserva pendiente de integración */}
                        <Button
                            id="reserve-event"
                            type="button"
                            className="w-full mt-5"
                            disabled
                        >
                            {availableSpots > 0
                                ? "Reservar lugar"
                                : "Sin disponibilidad"}
                        </Button>

                        <p className="mt-2 text-[10px] text-[#B5A89E] text-center">
                            Reservas aún no habilitadas
                        </p>

                        {/* Contacto */}
                        {(event.contactEmail || event.contactPhone) && (
                            <div className="mt-5 pt-5 border-t border-[#351C1D] space-y-3 text-xs text-[#B5A89E]">

                                {event.contactEmail && (
                                    <div className="flex items-center gap-2 break-all">

                                        <Mail
                                            size={13}
                                            className="shrink-0"
                                        />

                                        <span>
                                            {event.contactEmail}
                                        </span>

                                    </div>
                                )}

                                {event.contactPhone && (
                                    <div className="flex items-center gap-2">

                                        <Phone size={13} />

                                        <span>
                                            {event.contactPhone}
                                        </span>

                                    </div>
                                )}

                            </div>
                        )}

                    </aside>

                </div>

            </div>

        </section>
    );
}
