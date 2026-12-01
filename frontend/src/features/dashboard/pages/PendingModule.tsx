import { Construction } from "lucide-react";

interface PendingModuleProps {
    description: string;
}

export default function PendingModule({
    description
}: PendingModuleProps) {

    return (
        <section className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-md border border-border bg-card p-6 text-center">

            <Construction
                size={32}
                className="text-accent"
                aria-hidden="true"
            />

            <h2 className="font-serif text-xl text-foreground">
                Módulo en desarrollo
            </h2>

            <p className="max-w-md text-sm text-accent">
                {description}
            </p>

        </section>
    );
}