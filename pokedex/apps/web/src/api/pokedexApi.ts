import { apiGet } from "./httpClient";
import type { PokemonListItem, PokemonDetail, PokemonItem, WinrateData } from "../types/pokemon";

export const pokedexApi = {
    getPokemonList(page: number = 0, limit: number = 100): Promise<PokemonListItem[]> {
        return apiGet<PokemonListItem[]>("/api/pokemon", {
            offset: String(page * limit),
            limit: String(limit),
        });
    },

    getPokemonDetail(nameOrId: string | number): Promise<PokemonDetail> {
        return apiGet<PokemonDetail>(`/api/pokemon/${nameOrId}`);
    },

    getItems(): Promise<PokemonItem[]> {
        return apiGet<PokemonItem[]>("/api/items");
    },

    getWinrate(): Promise<WinrateData> {
        return apiGet<WinrateData>("/api/winrate");
    },
};