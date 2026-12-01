import { useLocation } from "react-router-dom";
import { Plus } from "lucide-react";

import Button from "../../../components/ui/Button";
import { DASHBOARD_NAVIGATION } from "../constants/dashboardNavigation";

export default function DashboardHeader() {

    const { pathname } = useLocation();

    const currentPage = DASHBOARD_NAVIGATION.find(
        (item) => item.path === pathname
    );

    const title = currentPage?.title ?? "Panel de control";

    return (
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-card/20 px-4 sm:px-6 py-5">

            <div>

                <p className="text-[10px] font-mono uppercase tracking-widest text-accent">
                    Panel de control
                </p>

                <h1 className="mt-1 font-serif text-xl font-semibold text-foreground">
                    {title}
                </h1>

            </div>

            <Button
                id="header-create-event"
                type="button"
                disabled
                className="hidden sm:flex items-center gap-2 !py-2"
            >
                <Plus size={13} />
                Crear evento
            </Button>

        </header>
    );
}