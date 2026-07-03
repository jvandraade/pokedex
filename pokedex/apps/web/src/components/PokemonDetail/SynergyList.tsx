import { formatPokemonName } from "../../utils/formatters";
import type { PokemonSynergy } from "../../types/pokemon";

interface SynergyListProps {
    synergies: PokemonSynergy[];
}

export function SynergyList({ synergies }: SynergyListProps) {
    return (
        <div className="flex flex-col gap-2">
            {synergies.map((s) => (
                <div
                    key={s.id}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-200"
                >
                    <img
                        src={s.sprite}
                        alt={s.name}
                        className="w-10 h-10 object-contain"
                    />
                    <div className="flex flex-col gap-0.5">
                        <span className="text-white text-xs font-semibold">
                            {formatPokemonName(s.name)}
                        </span>
                        <span className="text-white/40 text-xs">{s.reason}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}