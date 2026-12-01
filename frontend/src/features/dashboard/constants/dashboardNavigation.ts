import {
    LayoutDashboard,
    CalendarDays,
    BarChart2,
    BookMarked
} from "lucide-react";

export const DASHBOARD_NAVIGATION = [
    {
        id: "overview",
        label: "Vista general",
        title: "Vista general",
        path: "/dashboard",
        icon: LayoutDashboard
    },
    {
        id: "myevents",
        label: "Mis eventos",
        title: "Mis eventos",
        path: "/dashboard/events",
        icon: CalendarDays
    },
    {
        id: "reports",
        label: "Reportes",
        title: "Reportes y análisis",
        path: "/dashboard/reports",
        icon: BarChart2
    },
    {
        id: "enrolled",
        label: "Inscritos",
        title: "Eventos inscritos",
        path: "/dashboard/enrolled",
        icon: BookMarked
    }
] as const;