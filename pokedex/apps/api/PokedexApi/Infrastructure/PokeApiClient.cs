using System.Net;
using System.Text.Json;
using Microsoft.Extensions.Options;

namespace PokedexApi.Infrastructure;

public sealed class PokeApiClient
{
    private readonly HttpClient _httpClient;
    private readonly PokeApiOptions _options;

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    public PokeApiClient(HttpClient httpClient, IOptions<PokeApiOptions> options)
    {
        _httpClient = httpClient;
        _options = options.Value;
    }

    public async Task<PokeApiResult<T>> GetAsync<T>(string path, CancellationToken ct)
    {
        var url = path.StartsWith("http")
            ? path
            : $"{_options.BaseUrl}{path}";

        using var response = await _httpClient.GetAsync(url, ct);
        var body = await response.Content.ReadAsStringAsync(ct);

        if (response.StatusCode == HttpStatusCode.NotFound)
            return PokeApiResult<T>.Fail(HttpStatusCode.NotFound, "Pokémon não encontrado.");

        if (!response.IsSuccessStatusCode)
            return PokeApiResult<T>.Fail(response.StatusCode, "Erro ao consultar a PokéAPI.");

        try
        {
            var data = JsonSerializer.Deserialize<T>(body, JsonOptions);
            if (data is null)
                return PokeApiResult<T>.Fail(HttpStatusCode.InternalServerError, "Resposta inválida da PokéAPI.");

            return PokeApiResult<T>.Ok(data);
        }
        catch (JsonException)
        {
            return PokeApiResult<T>.Fail(HttpStatusCode.InternalServerError, "Falha ao interpretar a resposta.");
        }
    }
}

public sealed class PokeApiResult<T>
{
    public bool Success { get; private init; }
    public T? Data { get; private init; }
    public HttpStatusCode StatusCode { get; private init; }
    public string? ErrorMessage { get; private init; }

    public static PokeApiResult<T> Ok(T data) => new()
    {
        Success = true,
        Data = data,
        StatusCode = HttpStatusCode.OK
    };

    public static PokeApiResult<T> Fail(HttpStatusCode statusCode, string message) => new()
    {
        Success = false,
        StatusCode = statusCode,
        ErrorMessage = message
    };
}