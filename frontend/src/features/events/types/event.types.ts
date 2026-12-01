export interface EventPrice {
    amount: number;
    currency: string;
}

export interface Event {
    id: string;
    title: string;
    description: string;
    organizer: string;
    date: string;
    time: string;
    location: string;
    city: string;
    participants: number;
    capacity: number;
    status: string;
    category: string;
    image: string;
    price: EventPrice | null;
    contactEmail: string | null;
    contactPhone: string | null;
}