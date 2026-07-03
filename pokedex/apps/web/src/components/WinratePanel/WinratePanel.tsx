import { formatPokemonName, formatWinrate } from "../../utils/formatters";
import type { WinrateData } from "../../types/pokemon";

interface WinratePanelProps {
    data: WinrateData;
}

export function WinratePanel({ data }: WinratePanelProps) {
    return (
        <div className="flex flex-col gap-6">

            {/* Individual */}
            <section>
                <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">
                    Winrate Individual
                </h3>
                <div className="flex flex-col gap-2">
                    {data.individual.map((entry) => (
                        <div
                            key={entry.pokemon}
                            className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/10"
                        >
                            <span className="text-white text-xs font-semibold">
                                {formatPokemonName(entry.pokemon)}
                            </span>
                            <div className="flex items-center gap-4 text-xs text-white/50">
                                <span className="text-green-400">{entry.wins}V</span>
                                <span className="text-red-400">{entry.losses}D</span>
                                <span className="text-white font-semibold">
                                    {formatWinrate(entry.winrate)}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Composições */}
            <section>
                <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">
                    Winrate por Composição
                </h3>
                <div className="flex flex-col gap-2">
                    {data.compositions.map((comp, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/10"
                        >
                            <div className="flex flex-wrap gap-1">
                                {comp.team.map((p) => (
                                    <span
                                        key={p}
                                        className="text-white/70 text-xs px-2 py-0.5 rounded-lg bg-white/10"
                                    >
                                        {formatPokemonName(p)}
                                    </span>
                                ))}
                            </div>
                            <div className="flex items-center gap-3 text-xs shrink-0 ml-3">
                                <span className="text-white/40">{comp.total} jogos</span>
                                <span className="text-white font-semibold">
                                    {formatWinrate(comp.winrate)}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
}