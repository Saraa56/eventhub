
import { NavLink, useNavigate } from "react-router-dom";

import {
    UserRound,
    Settings,
    LogOut,
    Plus
} from "lucide-react";

import Button from "../../../components/ui/Button";
import { STORAGE_KEYS } from "../../../constants/storage";
import { DASHBOARD_NAVIGATION } from "../constants/dashboardNavigation";

export default function DashboardSidebar() {

    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem(
            STORAGE_KEYS.IS_AUTHENTICATED
        );

        navigate("/login", { replace: true });
    }

    return (
        <aside className="flex flex-col border-border bg-sidebar lg:w-56 lg:shrink-0 lg:border-r lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)]">

            {/* Perfil */}
            <div className="hidden lg:block px-4 py-5 border-b border-border">

                <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary bg-secondary">

                        <UserRound
                            size={16}
                            className="text-accent"
                            aria-hidden="true"
                        />

                    </div>

                    <div className="min-w-0">

                        <p className="text-sm font-medium text-foreground truncate">
                            Organizador
                        </p>

                        <p className="text-[10px] font-mono text-accent">
                            Mi cuenta
                        </p>

                    </div>

                </div>

            </div>

            {/* Navegación */}
            <nav
                aria-label="Navegación del dashboard"
                className="flex overflow-x-auto border-b border-border px-3 lg:flex-1 lg:flex-col lg:gap-1 lg:py-4 lg:border-b-0"
            >

                {DASHBOARD_NAVIGATION.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.id}
                            to={item.path}
                            end={item.id === "overview"}
                            className={({ isActive }) =>
                                `flex shrink-0 items-center gap-2 whitespace-nowrap px-3 py-3 text-xs font-mono transition-colors border-b-2 lg:rounded-md lg:border lg:text-sm lg:font-sans ${
                                    isActive
                                        ? "border-accent text-foreground lg:border-border-strong/40 lg:bg-primary/50"
                                        : "border-transparent text-accent hover:bg-muted hover:text-foreground"
                                }`
                            }
                        >

                            <Icon
                                size={15}
                                aria-hidden="true"
                            />

                            {item.label}

                        </NavLink>
                    );
                })}

            </nav>

            {/* Acciones */}
            <div className="flex flex-wrap items-center gap-2 px-3 py-3 lg:block lg:space-y-1 lg:border-t lg:border-border">

                <Button
                    id="sidebar-create-event"
                    type="button"
                    disabled
                    className="flex items-center justify-center gap-2 lg:w-full lg:justify-start !py-2.5"
                >
                    <Plus size={15} />
                    Nuevo evento
                </Button>

                <Button
                    id="sidebar-settings"
                    type="button"
                    variant="plano"
                    disabled
                    className="hidden lg:flex items-center gap-3 w-full text-accent !py-2.5"
                >
                    <Settings size={15} />
                    Configuración
                </Button>

                <Button
                    id="sidebar-logout"
                    type="button"
                    variant="plano"
                    onClick={handleLogout}
                    className="flex items-center gap-3 text-accent hover:bg-muted hover:text-foreground lg:w-full !py-2.5"
                >
                    <LogOut size={15} />
                    Cerrar sesión
                </Button>

            </div>

        </aside>
    );
}
