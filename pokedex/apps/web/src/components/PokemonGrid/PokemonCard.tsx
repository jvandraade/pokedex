import { Badge } from "../ui/Badge";
import { formatPokemonName } from "../../utils/formatters";
import type { PokemonListItem } from "../../types/pokemon";

interface PokemonCardProps {
    pokemon: PokemonListItem;
    onClick: (id: number) => void;
}

export function PokemonCard({ pokemon, onClick }: PokemonCardProps) {
    return (
        <div
            onClick={() => onClick(pokemon.id)}
            className="group relative flex flex-col items-center gap-2 p-3 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm cursor-pointer transition-all duration-200 hover:bg-white/10 hover:border-blue-400/40 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/10"
        >
            <div className="relative w-20 h-20 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-white/5 group-hover:bg-blue-400/10 transition-colors duration-200" />
                <img
                    src={pokemon.sprite}
                    alt={pokemon.name}
                    className="w-16 h-16 object-contain drop-shadow-md relative z-10"
                    loading="lazy"
                />
            </div>

            <span className="text-white/40 text-xs font-mono">
                #{String(pokemon.id).padStart(3, "0")}
            </span>

            <p className="text-white text-xs font-semibold text-center leading-tight">
                {formatPokemonName(pokemon.name)}
            </p>

            <div className="flex gap-1 flex-wrap justify-center">
                {pokemon.types.map((type) => (
                    <Badge key={type} type={type} />
                ))}
            </div>
        </div>
    );
}