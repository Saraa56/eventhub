import { Activity } from "lucide-react";

export default function RecentActivity() {

    return (
        <section className="overflow-hidden rounded-md border border-border bg-card">

            <header className="border-b border-border px-5 py-4">

                <h2 className="text-sm font-medium text-foreground">
                    Actividad reciente
                </h2>

            </header>

            <div className="flex min-h-48 flex-col items-center justify-center gap-3 px-5 py-8 text-center">

                <Activity
                    size={28}
                    className="text-accent/50"
                    aria-hidden="true"
                />

                <p className="text-sm text-accent">
                    No hay actividad registrada
                </p>

                <p className="text-xs text-accent/70 leading-relaxed">
                    Aquí aparecerán las inscripciones,
                    confirmaciones y cancelaciones
                    de tus eventos.
                </p>

            </div>

        </section>
    );
}