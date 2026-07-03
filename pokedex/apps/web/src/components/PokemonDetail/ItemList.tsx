import { formatPokemonName } from "../../utils/formatters";
import type { PokemonItem } from "../../types/pokemon";

interface ItemListProps {
    items: PokemonItem[];
}

export function ItemList({ items }: ItemListProps) {
    return (
        <div className="flex flex-col gap-2">
            {items.map((item) => (
                <div
                    key={item.id}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-200"
                >
                    <img
                        src={item.sprite}
                        alt={item.name}
                        className="w-8 h-8 object-contain"
                    />
                    <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                        <span className="text-white text-xs font-semibold">
                            {formatPokemonName(item.name)}
                        </span>
                        <span className="text-white/40 text-xs truncate">
                            {item.effect}
                        </span>
                    </div>
                    <span className="text-white/30 text-xs shrink-0">
                        {item.category}
                    </span>
                </div>
            ))}
        </div>
    );
}