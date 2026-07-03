using PokedexApi.Infrastructure;

namespace PokedexApi.Features.Pokemon;

public static class GetPokemonDetailEndpoint
{
    public static void MapGetPokemonDetail(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/pokemon/{nameOrId}", HandleAsync)
            .WithName("GetPokemonDetail")
            .WithSummary("Retorna os detalhes de um Pokémon pelo nome ou ID");
    }

    private static async Task<IResult> HandleAsync(
        string nameOrId,
        PokeApiClient client,
        CancellationToken ct)
    {
        var result = await client.GetAsync<PokeApiPokemonRaw>($"/pokemon/{nameOrId.ToLower()}", ct);

        if (!result.Success || result.Data is null)
            return Results.Json(new { message = result.ErrorMessage },
                statusCode: (int)result.StatusCode);

        var raw = result.Data;

        var stats = raw.Stats.Select(s => new PokemonStatResponse(
            Name: s.Stat.Name,
            Value: s.BaseStat
        )).ToList();

        // Pega os primeiros 4 movimentos como sugestão
        var moves = raw.Moves.Take(4).Select(m => new PokemonMoveResponse(
            Name: m.Move.Name,
            Type: "normal",
            Category: "physical",
            Power: null,
            Accuracy: null
        )).ToList();

        // Nature recomendada baseada no maior stat
        var topStat = raw.Stats.MaxBy(s => s.BaseStat);
        var natures = GetRecommendedNatures(topStat?.Stat.Name ?? "");

        // Sinergias básicas por tipo
        var synergies = GetSynergiesByType(raw.Types.Select(t => t.Type.Name).ToList());

        var ability = raw.Abilities.FirstOrDefault(a => !a.IsHidden)?.Ability.Name
            ?? raw.Abilities.FirstOrDefault()?.Ability.Name
            ?? "";

        var response = new PokemonDetailResponse(
            Id: raw.Id,
            Name: raw.Name,
            Sprite: raw.Sprites.FrontDefault ?? "",
            SpriteShiny: raw.Sprites.FrontShiny ?? "",
            Types: raw.Types.Select(t => t.Type.Name).ToList(),
            Stats: stats,
            Moves: moves,
            Natures: natures,
            Synergies: synergies,
            Height: raw.Height,
            Weight: raw.Weight,
            Ability: ability
        );

        return Results.Ok(response);
    }

    private static List<PokemonNatureResponse> GetRecommendedNatures(string topStat)
    {
        return topStat switch
        {
            "attack" => new List<PokemonNatureResponse>
            {
                new("adamant", "attack", "special-attack"),
                new("jolly", "speed", "special-attack"),
            },
            "special-attack" => new List<PokemonNatureResponse>
            {
                new("modest", "special-attack", "attack"),
                new("timid", "speed", "attack"),
            },
            "speed" => new List<PokemonNatureResponse>
            {
                new("jolly", "speed", "special-attack"),
                new("timid", "speed", "attack"),
            },
            "defense" or "special-defense" => new List<PokemonNatureResponse>
            {
                new("bold", "defense", "attack"),
                new("calm", "special-defense", "attack"),
            },
            _ => new List<PokemonNatureResponse>
            {
                new("serious", null, null),
            }
        };
    }

    private static List<PokemonSynergyResponse> GetSynergiesByType(List<string> types)
    {
        var synergies = new List<PokemonSynergyResponse>();

        if (types.Contains("dragon") || types.Contains("ground"))
            synergies.Add(new(385, "jirachi", "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/385.png", "Suporte com Follow Me e cura"));

        if (types.Contains("fire") || types.Contains("water"))
            synergies.Add(new(143, "snorlax", "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png", "Bulk e Trick Room"));

        if (types.Contains("psychic") || types.Contains("fairy"))
            synergies.Add(new(289, "slaking", "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/289.png", "Pressão física"));

        return synergies;
    }
}