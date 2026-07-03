export interface PokemonListItem {
    id: number;
    name: string;
    sprite: string;
    types: string[];
}

export interface PokemonStat {
    name: string;
    value: number;
}

export interface PokemonMove {
    name: string;
    type: string;
    category: string;
    power: number | null;
    accuracy: number | null;
}

export interface PokemonNature {
    name: string;
    increased: string | null;
    decreased: string | null;
}

export interface PokemonItem {
    id: number;
    name: string;
    sprite: string;
    effect: string;
    category: string;
}

export interface PokemonSynergy {
    id: number;
    name: string;
    sprite: string;
    reason: string;
}

export interface PokemonDetail {
    id: number;
    name: string;
    sprite: string;
    spriteShiny: string;
    types: string[];
    stats: PokemonStat[];
    moves: PokemonMove[];
    natures: PokemonNature[];
    synergies: PokemonSynergy[];
    height: number;
    weight: number;
    ability: string;
}

export interface WinrateEntry {
    pokemon: string;
    wins: number;
    losses: number;
    winrate: number;
}

export interface WinrateData {
    individual: WinrateEntry[];
    compositions: {
        team: string[];
        winrate: number;
        total: number;
    }[];
}