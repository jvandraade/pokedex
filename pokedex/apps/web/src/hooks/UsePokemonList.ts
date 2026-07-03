import { useState, useEffect } from "react";
import { pokedexApi } from "../api/pokedexApi";
import { ApiRequestError } from "../api/httpClient";
import type { PokemonListItem } from "../types/pokemon";

interface UsePokemonListState {
    pokemon: PokemonListItem[];
    isLoading: boolean;
    error: string | null;
}

export function usePokemonList() {
    const [state, setState] = useState<UsePokemonListState>({
        pokemon: [],
        isLoading: true,
        error: null,
    });

    const [search, setSearch] = useState("");

    useEffect(() => {
        async function fetchList() {
            setState((prev) => ({ ...prev, isLoading: true, error: null }));
            try {
                const data = await pokedexApi.getPokemonList();
                setState({ pokemon: data, isLoading: false, error: null });
            } catch (err) {
                const message =
                    err instanceof ApiRequestError
                        ? err.message
                        : "Erro ao carregar a lista de Pokémon.";
                setState({ pokemon: [], isLoading: false, error: message });
            }
        }

        fetchList();
    }, []);

    const filtered = state.pokemon.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    return { ...state, filtered, search, setSearch };
}