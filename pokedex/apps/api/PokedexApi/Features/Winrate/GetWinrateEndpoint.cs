using PokedexApi.Infrastructure;

namespace PokedexApi.Features.Winrate;

public static class GetWinrateEndpoint
{
    public static void MapGetWinrate(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/winrate", Handle)
            .WithName("GetWinrate")
            .WithSummary("Retorna os dados de winrate importados");
    }

    private static IResult Handle(WinrateStore store)
    {
        var data = store.GetData();
        return Results.Ok(data);
    }
}