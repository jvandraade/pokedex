namespace PokedexApi.Features.Winrate;

public sealed record WinrateEntry(
    string Pokemon,
    int Wins,
    int Losses,
    double Winrate
);

public sealed record CompositionEntry(
    List<string> Team,
    double Winrate,
    int Total
);

public sealed record WinrateData(
    List<WinrateEntry> Individual,
    List<CompositionEntry> Compositions
);