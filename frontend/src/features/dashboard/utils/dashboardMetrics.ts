import type { Event } from "../../events/types/event.types";
import { getEventCapacity } from "../../events/utils/eventCapacity";

const ACTIVE_STATUSES = [
    "PRÓXIMO",
    "ACTIVO",
    "AGOTADO",
    "ÚLTIMOS CUPOS"
];

export function getDashboardMetrics(events: Event[]) {

    const totalEvents = events.length;

    const activeEvents = events.filter(
        (event) => ACTIVE_STATUSES.includes(event.status)
    ).length;

    const totalParticipants = events.reduce(
        (total, event) => total + event.participants,
        0
    );

    const totalOccupancy = events.reduce(
        (total, event) => {
            const { occupancy } = getEventCapacity(
                event.participants,
                event.capacity
            );

            return total + occupancy;
        },
        0
    );

    const averageOccupancy = totalEvents > 0
        ? totalOccupancy / totalEvents
        : 0;

    const revenueByCurrency = new Map<string, number>();

    for (const event of events) {

        if (!event.price) continue;

        const { amount, currency } = event.price;

        const estimatedRevenue =
            amount * event.participants;

        const currentRevenue =
            revenueByCurrency.get(currency) ?? 0;

        revenueByCurrency.set(
            currency,
            currentRevenue + estimatedRevenue
        );
    }

    return {
        totalEvents,
        activeEvents,
        totalParticipants,
        averageOccupancy,
        revenueByCurrency
    };
}