namespace PokedexApi.Features.Pokemon;

public sealed record PokemonListItemResponse(
    int Id,
    string Name,
    string Sprite,
    List<string> Types
);

public sealed record PokemonStatResponse(
    string Name,
    int Value
);

public sealed record PokemonMoveResponse(
    string Name,
    string Type,
    string Category,
    int? Power,
    int? Accuracy
);

public sealed record PokemonNatureResponse(
    string Name,
    string? Increased,
    string? Decreased
);

public sealed record PokemonSynergyResponse(
    int Id,
    string Name,
    string Sprite,
    string Reason
);

public sealed record PokemonDetailResponse(
    int Id,
    string Name,
    string Sprite,
    string SpriteShiny,
    List<string> Types,
    List<PokemonStatResponse> Stats,
    List<PokemonMoveResponse> Moves,
    List<PokemonNatureResponse> Natures,
    List<PokemonSynergyResponse> Synergies,
    int Height,
    int Weight,
    string Ability
);