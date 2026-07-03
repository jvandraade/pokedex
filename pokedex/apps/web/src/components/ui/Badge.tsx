import { typeColor, formatTypeName } from "../../utils/formatters";

interface BadgeProps {
    type: string;
}

export function Badge({ type }: BadgeProps) {
    return (
        <span
            style={{ backgroundColor: typeColor(type) }}
            className="px-2 py-0.5 rounded-full text-white text-xs font-semibold tracking-wide"
        >
            {formatTypeName(type)}
        </span>
    );
}