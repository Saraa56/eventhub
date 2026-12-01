
import {
    CalendarDays,
    Users,
    Activity,
    TrendingUp
} from "lucide-react";

import MetricCard from "../components/MetricCard";
import RecentEvents from "../components/RecentEvents";
import RecentActivity from "../components/RecentActivity";

import { getDashboardMetrics } from "../utils/dashboardMetrics";
import { events } from "../../events/data/events.mock";

export default function Dashboard() {

    const metrics = getDashboardMetrics(events);

    const revenueEntries = Array.from(
        metrics.revenueByCurrency.entries()
    );

    return (
        <div className="space-y-8">

            {/* Aviso temporal */}
            <p className="text-xs font-mono text-accent/70">
                Vista de demostración · Datos simulados
            </p>

            {/* Indicadores */}
            <section
                aria-label="Indicadores de gestión"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
            >

                <MetricCard
                    title="Eventos activos"
                    value={String(metrics.activeEvents)}
                    icon={CalendarDays}
                    description={`${metrics.totalEvents} eventos en total`}
                />

                <MetricCard
                    title="Asistentes totales"
                    value={metrics.totalParticipants.toLocaleString("es-CO")}
                    icon={Users}
                    description="Participaciones registradas"
                />

                <MetricCard
                    title="Ocupación promedio"
                    value={`${metrics.averageOccupancy.toFixed(0)}%`}
                    icon={Activity}
                    description="Promedio por evento"
                />

                <MetricCard
                    title="Ingresos estimados"
                    value={
                        revenueEntries.length > 0
                            ? `${revenueEntries.length} monedas`
                            : "Sin datos"
                    }
                    icon={TrendingUp}
                >

                    <dl className="mt-3 space-y-1 border-t border-border pt-3">

                        {revenueEntries.map(([currency, amount]) => (

                            <div
                                key={currency}
                                className="flex items-center justify-between gap-2 text-[10px] font-mono text-accent"
                            >

                                <dt>{currency}</dt>

                                <dd>
                                    {amount.toLocaleString("es-CO")}
                                </dd>

                            </div>

                        ))}

                    </dl>

                </MetricCard>

            </section>

            {/* Eventos y actividad */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2 min-w-0">

                    <RecentEvents events={events} />

                </div>

                <div className="min-w-0">

                    <RecentActivity />

                </div>

            </div>

        </div>
    );
}
