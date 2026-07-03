namespace PokedexApi.Features.Items;

public sealed record ItemResponse(
    int Id,
    string Name,
    string Sprite,
    string Effect,
    string Category
);