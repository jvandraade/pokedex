import { type ChangeEvent } from "react";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        onChange(e.target.value);
    }

    return (
        <div className="relative w-full max-w-md">
            <input
                type="text"
                placeholder="Buscar Pokémon..."
                value={value}
                onChange={handleChange}
                className="w-full h-11 pl-4 pr-10 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-white/40 text-sm outline-none focus:border-blue-400 transition-colors duration-200"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 text-lg">
                🔍
            </span>
        </div>
    );
}