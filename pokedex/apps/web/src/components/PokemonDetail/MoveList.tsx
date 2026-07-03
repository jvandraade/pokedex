import { formatPokemonName, formatTypeName, typeColor } from "../../utils/formatters";
import type { PokemonMove } from "../../types/pokemon";

interface MoveListProps {
    moves: PokemonMove[];
}

export function MoveList({ moves }: MoveListProps) {
    return (
        <div className="flex flex-col gap-2">
            {moves.map((move) => (
                <div
                    key={move.name}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-200"
                >
                    <div className="flex items-center gap-2">
                        <span
                            style={{ backgroundColor: typeColor(move.type) }}
                            className="w-2 h-2 rounded-full shrink-0"
                        />
                        <span className="text-white text-xs font-semibold">
                            {formatPokemonName(move.name)}
                        </span>
                        <span className="text-white/40 text-xs">
                            {formatTypeName(move.type)}
                        </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-white/50">
                        <span>Poder: {move.power ?? "—"}</span>
                        <span>Precisão: {move.accuracy ?? "—"}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}