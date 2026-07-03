import { useState } from "react";
import { usePokemonList } from "./hooks/usePokemonList";
import { usePokemonDetail } from "./hooks/usePokemonDetail";
import { PokemonGrid } from "./components/PokemonGrid/PokemonGrid";
import { PokemonDetail } from "./components/PokemonDetail/PokemonDetail";
import { SearchBar } from "./components/SearchBar/SearchBar";

export default function App() {
    const { filtered, isLoading, error, search, setSearch } = usePokemonList();
    const { pokemon, isLoading: detailLoading, error: detailError, fetchDetail, clear } = usePokemonDetail();
    const [showWinrate, setShowWinrate] = useState(false);

    function handleSelect(id: number) {
        fetchDetail(id);
    }

    return (
        <div className="min-h-screen bg-[#0a1628] text-white">

            {/* Background gradiente */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <header className="relative z-10 flex flex-col items-center gap-4 pt-10 pb-6 px-6">
                <div className="flex flex-col items-center gap-1">
                    <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-300 via-purple-300 to-emerald-300 bg-clip-text text-transparent">
                        Pokédex
                    </h1>
                    <p className="text-white/40 text-sm">Pokémon Champions — Reg. M-B</p>
                </div>

                <div className="flex items-center gap-3 w-full max-w-xl">
                    <SearchBar value={search} onChange={setSearch} />
                    <button
                        onClick={() => setShowWinrate(!showWinrate)}
                        className={`shrink-0 h-11 px-4 rounded-xl text-xs font-semibold border transition-all duration-200 ${showWinrate
                                ? "bg-purple-500/20 border-purple-400/40 text-purple-300"
                                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                            }`}
                    >
                        Winrate
                    </button>
                </div>

                <p className="text-white/30 text-xs">
                    {filtered.length} Pokémon encontrados
                </p>
            </header>

            {/* Grid */}
            <main className="relative z-10 px-6 pb-12">
                <PokemonGrid
                    pokemon={filtered}
                    isLoading={isLoading}
                    error={error}
                    onSelect={handleSelect}
                />
            </main>

            {/* Detail Modal */}
            <PokemonDetail
                pokemon={pokemon}
                isLoading={detailLoading}
                error={detailError}
                onClose={clear}
            />

        </div>
    );
}