using System.Text.Json;
using PokedexApi.Features.Winrate;

namespace PokedexApi.Infrastructure;

/// <summary>
/// Armazena os dados de winrate em memória após o upload do CSV/JSON.
/// Em produção isso poderia ser um banco de dados, mas pra portfólio
/// in-memory é suficiente e mais simples.
/// </summary>
public sealed class WinrateStore
{
    private WinrateData _data = new(new List<WinrateEntry>(), new List<CompositionEntry>());

    public WinrateData GetData() => _data;

    public void ImportFromJson(string json)
    {
        var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
        var imported = JsonSerializer.Deserialize<WinrateData>(json, options);
        if (imported is not null)
            _data = imported;
    }

    public void ImportFromCsv(string csv)
    {
        var entries = new List<WinrateEntry>();
        var lines = csv.Split('\n', StringSplitOptions.RemoveEmptyEntries);

        // Pula o header
        foreach (var line in lines.Skip(1))
        {
            var cols = line.Split(',');
            if (cols.Length < 3) continue;

            var pokemon = cols[0].Trim();
            if (!int.TryParse(cols[1].Trim(), out var wins)) continue;
            if (!int.TryParse(cols[2].Trim(), out var losses)) continue;

            var total = wins + losses;
            var winrate = total > 0 ? (double)wins / total : 0;

            entries.Add(new WinrateEntry(pokemon, wins, losses, winrate));
        }

        _data = _data with { Individual = entries };
    }
}