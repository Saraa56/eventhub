import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
    title: string;
    value: string;
    icon: LucideIcon;
    description?: string;
    children?: ReactNode;
}

export default function MetricCard({
    title,
    value,
    icon: Icon,
    description,
    children
}: MetricCardProps) {

    return (
        <article className="min-w-0 rounded-md border border-border bg-card p-4 transition-colors hover:border-border-strong/40">

            <div className="flex items-center justify-between mb-3">

                <Icon
                    size={17}
                    className="text-accent"
                    aria-hidden="true"
                />

            </div>

            <p className="font-serif text-2xl font-semibold text-foreground">
                {value}
            </p>

            <h2 className="mt-1 text-xs text-accent">
                {title}
            </h2>

            {description && (
                <p className="mt-2 text-[10px] font-mono text-accent/70">
                    {description}
                </p>
            )}

            {children}

        </article>
    );
}