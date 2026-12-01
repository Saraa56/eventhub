export function getEventCapacity(
    participants: number,
    capacity: number
) {
    const occupancy = capacity > 0
        ? (participants / capacity) * 100
        : 0;

    const availableSpots = Math.max(
        0,
        capacity - participants
    );

    const progressWidth = Math.min(
        100,
        Math.max(0, occupancy)
    );

    return {
        occupancy,
        availableSpots,
        progressWidth
    };
}