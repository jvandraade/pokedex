import { PokemonCard } from "./PokemonCard";
import { Spinner } from "../ui/Spinner";
import type { PokemonListItem } from "../../types/pokemon";

interface PokemonGridProps {
    pokemon: PokemonListItem[];
    isLoading: boolean;
    error: string | null;
    onSelect: (id: number) => void;
}

export function PokemonGrid({ pokemon, isLoading, error, onSelect }: PokemonGridProps) {
    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-24">
                <Spinner />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center py-24">
                <p className="text-red-400 text-sm">{error}</p>
            </div>
        );
    }

    if (pokemon.length === 0) {
        return (
            <div className="flex items-center justify-center py-24">
                <p className="text-white/40 text-sm">Nenhum Pokémon encontrado.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 xl:grid-cols-9 gap-3">
            {pokemon.map((p) => (
                <PokemonCard key={p.id} pokemon={p} onClick={onSelect} />
            ))}
        </div>
    );
}