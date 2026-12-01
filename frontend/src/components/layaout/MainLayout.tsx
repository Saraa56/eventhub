
import { Link, Outlet } from "react-router-dom";
import { CalendarDays, UserRound } from "lucide-react";

import DashboardSidebar from "../../features/dashboard/components/DashboardSidebar";
import DashboardHeader from "../../features/dashboard/components/DashboardHeader";

export default function MainLayout() {

    return (
        <div className="min-h-screen bg-background text-foreground">

            {/* Navegación superior administrativa */}
            <header className="sticky top-0 z-40 border-b border-border bg-background">

                <nav
                    aria-label="Navegación principal"
                    className="flex h-16 items-center justify-between px-4 sm:px-6"
                >

                    <Link
                        to="/"
                        className="flex items-center gap-3"
                    >

                        <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary">

                            <CalendarDays size={16} />

                        </span>

                        <span className="font-serif font-semibold">
                            EventHub
                        </span>

                    </Link>

                    <div className="flex items-center gap-5">

                        <Link
                            to="/explore"
                            className="text-sm text-accent hover:text-foreground transition-colors"
                        >
                            Explorar
                        </Link>

                        <Link
                            to="/dashboard"
                            aria-label="Mi panel de control"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-secondary text-accent hover:text-foreground"
                        >
                            <UserRound size={15} />
                        </Link>

                    </div>

                </nav>

            </header>

            {/* Estructura administrativa */}
            <div className="flex min-h-[calc(100dvh-4rem)] flex-col lg:flex-row">

                <DashboardSidebar />

                <main className="flex-1 min-w-0">

                    <DashboardHeader />

                    <div className="max-w-5xl px-4 sm:px-6 py-8">

                        <Outlet />

                    </div>

                </main>

            </div>

        </div>
    );
}
