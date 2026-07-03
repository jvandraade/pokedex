import { StatBar } from "./StatBar";
import { MoveList } from "./MoveList";
import { SynergyList } from "./SynergyList";
import { Badge } from "../ui/Badge";
import { Spinner } from "../ui/Spinner";
import { formatPokemonName } from "../../utils/formatters";
import type { PokemonDetail as PokemonDetailType } from "../../types/pokemon";

interface PokemonDetailProps {
    pokemon: PokemonDetailType | null;
    isLoading: boolean;
    error: string | null;
    onClose: () => void;
}

export function PokemonDetail({ pokemon, isLoading, error, onClose }: PokemonDetailProps) {
    if (!pokemon && !isLoading && !error) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-[#0f1923]/95 backdrop-blur-xl shadow-2xl shadow-black/50">

                {isLoading && (
                    <div className="flex items-center justify-center py-24">
                        <Spinner />
                    </div>
                )}

                {error && (
                    <div className="flex items-center justify-center py-24">
                        <p className="text-red-400 text-sm">{error}</p>
                    </div>
                )}

                {pokemon && !isLoading && (
                    <>
                        {/* Header */}
                        <div className="relative flex flex-col items-center pt-8 pb-6 px-6 border-b border-white/10">
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors text-xl"
                            >
                                ✕
                            </button>

                            <img
                                src={pokemon.spriteShiny ?? pokemon.sprite}
                                alt={pokemon.name}
                                className="w-32 h-32 object-contain drop-shadow-2xl"
                            />

                            <span className="text-white/30 text-sm font-mono mt-2">
                                #{String(pokemon.id).padStart(3, "0")}
                            </span>

                            <h2 className="text-white text-2xl font-bold mt-1">
                                {formatPokemonName(pokemon.name)}
                            </h2>

                            <div className="flex gap-2 mt-3">
                                {pokemon.types.map((type) => (
                                    <Badge key={type} type={type} />
                                ))}
                            </div>

                            <div className="flex gap-6 mt-4 text-xs text-white/40">
                                <span>Altura: {(pokemon.height / 10).toFixed(1)}m</span>
                                <span>Peso: {(pokemon.weight / 10).toFixed(1)}kg</span>
                                <span>Habilidade: {formatPokemonName(pokemon.ability)}</span>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="flex flex-col gap-6 p-6">

                            {/* Stats */}
                            <section>
                                <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">
                                    Stats Base
                                </h3>
                                <div className="flex flex-col gap-2">
                                    {pokemon.stats.map((stat) => (
                                        <StatBar key={stat.name} stat={stat} />
                                    ))}
                                </div>
                            </section>

                            {/* Natures */}
                            <section>
                                <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">
                                    Natures Recomendadas
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {pokemon.natures.map((nature) => (
                                        <div
                                            key={nature.name}
                                            className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs"
                                        >
                                            <span className="text-white font-semibold">
                                                {formatPokemonName(nature.name)}
                                            </span>
                                            {nature.increased && (
                                                <span className="text-green-400 ml-1">
                                                    +{formatPokemonName(nature.increased)}
                                                </span>
                                            )}
                                            {nature.decreased && (
                                                <span className="text-red-400 ml-1">
                                                    -{formatPokemonName(nature.decreased)}
                                                </span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Moves */}
                            <section>
                                <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">
                                    Melhores Movimentos
                                </h3>
                                <MoveList moves={pokemon.moves} />
                            </section>

                            {/* Synergies */}
                            {pokemon.synergies.length > 0 && (
                                <section>
                                    <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">
                                        Sinergias de Time
                                    </h3>
                                    <SynergyList synergies={pokemon.synergies} />
                                </section>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}