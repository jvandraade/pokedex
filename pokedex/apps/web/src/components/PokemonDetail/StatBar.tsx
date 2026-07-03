import { formatStatName } from "../../utils/formatters";
import type { PokemonStat } from "../../types/pokemon";

interface StatBarProps {
    stat: PokemonStat;
}

export function StatBar({ stat }: StatBarProps) {
    const max = 255;
    const percentage = Math.min((stat.value / max) * 100, 100);

    const color =
        stat.value >= 100
            ? "from-green-400 to-emerald-500"
            : stat.value >= 60
                ? "from-blue-400 to-cyan-500"
                : "from-red-400 to-orange-500";

    return (
        <div className="flex items-center gap-3">
            <span className="text-white/50 text-xs w-20 text-right shrink-0">
                {formatStatName(stat.name)}
            </span>
            <span className="text-white text-xs font-semibold w-8 shrink-0">
                {stat.value}
            </span>
            <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                    className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-700`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}