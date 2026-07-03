using System.Text.Json.Serialization;
using PokedexApi.Infrastructure;

namespace PokedexApi.Features.Items;

public static class GetItemsEndpoint
{
    public static void MapGetItems(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/items", HandleAsync)
            .WithName("GetItems")
            .WithSummary("Retorna itens competitivos do jogo");
    }

    private static async Task<IResult> HandleAsync(
        PokeApiClient client,
        CancellationToken ct)
    {
        // Itens competitivos relevantes pro Champions/VGC
        var itemNames = new[]
        {
            "choice-scarf", "choice-band", "choice-specs",
            "life-orb", "focus-sash", "leftovers",
            "assault-vest", "rocky-helmet", "eviolite",
            "sitrus-berry", "lum-berry", "wiki-berry",
            "charizardite-y", "charizardite-x", "blazikenite",
            "gardevoirite", "garchompite", "salamencite",
            "metagrossite", "lopunnite", "swampertite"
        };

        var tasks = itemNames.Select(async name =>
        {
            var result = await client.GetAsync<PokeApiItemRaw>($"/item/{name}", ct);
            if (!result.Success || result.Data is null) return null;

            var raw = result.Data;
            var effect = raw.EffectEntries
                .FirstOrDefault(e => e.Language.Name == "en")
                ?.ShortEffect ?? "";

            return new ItemResponse(
                Id: raw.Id,
                Name: raw.Name,
                Sprite: raw.Sprites.Default ?? "",
                Effect: effect,
                Category: raw.Category.Name
            );
        });

        var results = await Task.WhenAll(tasks);
        var items = results.Where(i => i is not null).ToList();

        return Results.Ok(items);
    }
}

internal sealed class PokeApiItemRaw
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;

    [JsonPropertyName("category")]
    public PokeApiNamedResource Category { get; set; } = new();

    [JsonPropertyName("sprites")]
    public PokeApiItemSprites Sprites { get; set; } = new();

    [JsonPropertyName("effect_entries")]
    public List<PokeApiEffectEntry> EffectEntries { get; set; } = new();
}

internal sealed class PokeApiItemSprites
{
    [JsonPropertyName("default")]
    public string? Default { get; set; }
}

internal sealed class PokeApiEffectEntry
{
    [JsonPropertyName("short_effect")]
    public string ShortEffect { get; set; } = string.Empty;

    [JsonPropertyName("language")]
    public PokeApiNamedResource Language { get; set; } = new();
}

internal sealed class PokeApiNamedResource
{
    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;

    [JsonPropertyName("url")]
    public string Url { get; set; } = string.Empty;
}