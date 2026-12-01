import type { LucideIcon } from "lucide-react";

interface EventInfoCardProps {
    icon: LucideIcon;
    label: string;
    value: string;
}

export function EventInfoCard({
    icon: Icon,
    label,
    value
}: EventInfoCardProps) {
    return (
        <div className="rounded-sm border border-[#351C1D]/60 bg-[#100608] p-3">

            <div className="flex items-center gap-2 text-[#B5A89E]">

                <Icon size={12} aria-hidden="true" />

                <span className="text-[10px] font-mono uppercase tracking-wide">
                    {label}
                </span>

            </div>

            <p className="mt-1 text-xs text-[#F0EAE4]">
                {value}
            </p>

        </div>
    );
}