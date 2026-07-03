import { useState, useCallback } from "react";
import { pokedexApi } from "../api/pokedexApi";
import { ApiRequestError } from "../api/httpClient";
import type { PokemonDetail } from "../types/pokemon";

interface UsePokemonDetailState {
    pokemon: PokemonDetail | null;
    isLoading: boolean;
    error: string | null;
}

export function usePokemonDetail() {
    const [state, setState] = useState<UsePokemonDetailState>({
        pokemon: null,
        isLoading: false,
        error: null,
    });

    const fetchDetail = useCallback(async (nameOrId: string | number) => {
        setState({ pokemon: null, isLoading: true, error: null });
        try {
            const data = await pokedexApi.getPokemonDetail(nameOrId);
            setState({ pokemon: data, isLoading: false, error: null });
        } catch (err) {
            const message =
                err instanceof ApiRequestError
                    ? err.message
                    : "Erro ao carregar detalhes do Pokémon.";
            setState({ pokemon: null, isLoading: false, error: message });
        }
    }, []);

    const clear = useCallback(() => {
        setState({ pokemon: null, isLoading: false, error: null });
    }, []);

    return { ...state, fetchDetail, clear };
}