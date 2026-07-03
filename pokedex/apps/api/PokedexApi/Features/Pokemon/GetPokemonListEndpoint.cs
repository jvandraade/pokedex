using System.Text.Json.Serialization;
using PokedexApi.Infrastructure;

namespace PokedexApi.Features.Pokemon;

public static class GetPokemonListEndpoint
{
    public static void MapGetPokemonList(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/pokemon", HandleAsync)
            .WithName("GetPokemonList")
            .WithSummary("Retorna a lista de Pokémon paginada");
    }

    private static async Task<IResult> HandleAsync(
        PokeApiClient client,
        CancellationToken ct,
        int offset = 0,
        int limit = 100)
    {
        var listResult = await client.GetAsync<PokeApiListResponse>(
            $"/pokemon?offset={offset}&limit={limit}", ct);

        if (!listResult.Success || listResult.Data is null)
            return Results.Json(new { message = listResult.ErrorMessage },
                statusCode: (int)listResult.StatusCode);

        var tasks = listResult.Data.Results.Select(async item =>
        {
            var detail = await client.GetAsync<PokeApiPokemonRaw>(item.Url, ct);
            if (!detail.Success || detail.Data is null) return null;

            var raw = detail.Data;
            return new PokemonListItemResponse(
                Id: raw.Id,
                Name: raw.Name,
                Sprite: raw.Sprites.FrontDefault ?? "",
                Types: raw.Types.Select(t => t.Type.Name).ToList()
            );
        });

        var results = await Task.WhenAll(tasks);
        var pokemon = results.Where(p => p is not null).ToList();

        return Results.Ok(pokemon);
    }
}

// DTOs internos da PokéAPI
internal sealed class PokeApiListResponse
{
    [JsonPropertyName("results")]
    public List<PokeApiListItem> Results { get; set; } = new();
}

internal sealed class PokeApiListItem
{
    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;

    [JsonPropertyName("url")]
    public string Url { get; set; } = string.Empty;
}

internal sealed class PokeApiPokemonRaw
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;

    [JsonPropertyName("height")]
    public int Height { get; set; }

    [JsonPropertyName("weight")]
    public int Weight { get; set; }

    [JsonPropertyName("sprites")]
    public PokeApiSprites Sprites { get; set; } = new();

    [JsonPropertyName("types")]
    public List<PokeApiTypeSlot> Types { get; set; } = new();

    [JsonPropertyName("stats")]
    public List<PokeApiStatSlot> Stats { get; set; } = new();

    [JsonPropertyName("moves")]
    public List<PokeApiMoveSlot> Moves { get; set; } = new();

    [JsonPropertyName("abilities")]
    public List<PokeApiAbilitySlot> Abilities { get; set; } = new();
}

internal sealed class PokeApiSprites
{
    [JsonPropertyName("front_default")]
    public string? FrontDefault { get; set; }

    [JsonPropertyName("front_shiny")]
    public string? FrontShiny { get; set; }
}

internal sealed class PokeApiTypeSlot
{
    [JsonPropertyName("type")]
    public PokeApiNamedResource Type { get; set; } = new();
}

internal sealed class PokeApiStatSlot
{
    [JsonPropertyName("base_stat")]
    public int BaseStat { get; set; }

    [JsonPropertyName("stat")]
    public PokeApiNamedResource Stat { get; set; } = new();
}

internal sealed class PokeApiMoveSlot
{
    [JsonPropertyName("move")]
    public PokeApiNamedResource Move { get; set; } = new();
}

internal sealed class PokeApiAbilitySlot
{
    [JsonPropertyName("is_hidden")]
    public bool IsHidden { get; set; }

    [JsonPropertyName("ability")]
    public PokeApiNamedResource Ability { get; set; } = new();
}

internal sealed class PokeApiNamedResource
{
    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;

    [JsonPropertyName("url")]
    public string Url { get; set; } = string.Empty;
}