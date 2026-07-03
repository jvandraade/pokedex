using PokedexApi.Infrastructure;

namespace PokedexApi.Features.Winrate;

public static class ImportWinrateEndpoint
{
    public static void MapImportWinrate(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/winrate/import", HandleAsync)
            .WithName("ImportWinrate")
            .WithSummary("Importa dados de winrate via JSON ou CSV")
            .DisableAntiforgery();
    }

    private static async Task<IResult> HandleAsync(
        HttpRequest request,
        WinrateStore store,
        CancellationToken ct)
    {
        if (!request.HasFormContentType)
            return Results.BadRequest(new { message = "Envie um arquivo via form-data." });

        var form = await request.ReadFormAsync(ct);
        var file = form.Files.FirstOrDefault();

        if (file is null)
            return Results.BadRequest(new { message = "Nenhum arquivo encontrado." });

        using var reader = new StreamReader(file.OpenReadStream());
        var content = await reader.ReadToEndAsync(ct);

        var extension = Path.GetExtension(file.FileName).ToLower();

        try
        {
            if (extension == ".json")
                store.ImportFromJson(content);
            else if (extension == ".csv")
                store.ImportFromCsv(content);
            else
                return Results.BadRequest(new { message = "Formato não suportado. Use .json ou .csv." });

            return Results.Ok(new { message = "Dados importados com sucesso!" });
        }
        catch (Exception ex)
        {
            return Results.Json(
                new { message = $"Erro ao importar: {ex.Message}" },
                statusCode: StatusCodes.Status500InternalServerError);
        }
    }
}