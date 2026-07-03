using PokedexApi.Features.Items;
using PokedexApi.Features.Pokemon;
using PokedexApi.Features.Winrate;
using PokedexApi.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<PokeApiOptions>(
    builder.Configuration.GetSection(PokeApiOptions.SectionName));

builder.Services.AddHttpClient<PokeApiClient>();

// WinrateStore como Singleton pra manter os dados em memória entre requests
builder.Services.AddSingleton<WinrateStore>();

builder.Services.AddEndpointsApiExplorer();

var allowedOrigin = builder.Configuration["Cors:AllowedOrigin"] ?? "http://localhost:5173";

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins(allowedOrigin)
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("AllowFrontend");

app.MapGetPokemonList();
app.MapGetPokemonDetail();
app.MapGetItems();
app.MapGetWinrate();
app.MapImportWinrate();

app.MapGet("/", () => Results.Ok(new { status = "Pokédex API rodando!" }));

app.Run();