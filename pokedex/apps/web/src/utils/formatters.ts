export function formatPokemonName(name: string): string {
    return name
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

export function formatStatName(name: string): string {
    const map: Record<string, string> = {
        hp: "HP",
        attack: "Ataque",
        defense: "Defesa",
        "special-attack": "Atq. Esp.",
        "special-defense": "Def. Esp.",
        speed: "Velocidade",
    };
    return map[name] ?? name;
}

export function formatTypeName(type: string): string {
    const map: Record<string, string> = {
        normal: "Normal",
        fire: "Fogo",
        water: "Água",
        electric: "Elétrico",
        grass: "Planta",
        ice: "Gelo",
        fighting: "Lutador",
        poison: "Veneno",
        ground: "Terra",
        flying: "Voador",
        psychic: "Psíquico",
        bug: "Inseto",
        rock: "Pedra",
        ghost: "Fantasma",
        dragon: "Dragão",
        dark: "Sombrio",
        steel: "Aço",
        fairy: "Fada",
    };
    return map[type] ?? type;
}

export function formatWinrate(value: number): string {
    return `${(value * 100).toFixed(1)}%`;
}

export function typeColor(type: string): string {
    const map: Record<string, string> = {
        normal: "#9CA3AF",
        fire: "#F97316",
        water: "#3B82F6",
        electric: "#EAB308",
        grass: "#22C55E",
        ice: "#67E8F9",
        fighting: "#EF4444",
        poison: "#A855F7",
        ground: "#D97706",
        flying: "#818CF8",
        psychic: "#EC4899",
        bug: "#84CC16",
        rock: "#78716C",
        ghost: "#6D28D9",
        dragon: "#7C3AED",
        dark: "#374151",
        steel: "#94A3B8",
        fairy: "#F9A8D4",
    };
    return map[type] ?? "#9CA3AF";
}