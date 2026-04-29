import { useEffect, useState } from "react";

type PokemonListItem = Readonly<{
    name: string;
    url: string;
}>;

type PokemonDetail = Readonly<{
    name: string;
    height: number;
    weight: number;
    sprites: { front_default: string };
    types: { type: { name: string } }[];
    stats: {
        base_stat: number;
        stat: { name: string }
    }[];
}>;

const typeColors: Record<string, string> = {
    normal: "bg-gray-400",
    fire: "bg-red-500",
    water: "bg-blue-500",
    electric: "bg-yellow-400",
    grass: "bg-green-500",
    ice: "bg-cyan-300",
    fighting: "bg-red-700",
    poison: "bg-purple-500",
    ground: "bg-yellow-600",
    flying: "bg-indigo-300",
    psychic: "bg-pink-500",
    bug: "bg-lime-500",
    rock: "bg-yellow-800",
    ghost: "bg-purple-700",
    dragon: "bg-indigo-700",
    dark: "bg-gray-700",
    steel: "bg-gray-500",
    fairy: "bg-pink-300",
};

export function PokemonExplorer() {
    const [list, setList] = useState<PokemonListItem[]>([]);
    const [selectedName, setSelectedName] = useState<string | null>();
    const [detail, setDetail] = useState<PokemonDetail | null>(null);
    const [loading, setLoading] = useState(false);
    const [listLoading, setListLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentIndex, setCurrentIndex] = useState(-1);

    useEffect(() => {
        setListLoading(true);
        fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
            .then(r => r.json())
            .then(data => setList(data.results))
            .finally(() => setListLoading(false));
    }, []);

    useEffect(() => {
        if (!selectedName) return;

        setLoading(true);
        fetch(`https://pokeapi.co/api/v2/pokemon/${selectedName}`)
            .then(r => r.json())
            .then(data => {
                setDetail(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [selectedName]);

    const filterPokemon = list.filter((l) =>
        l.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handlePokemonClick = (name: string, index: number) => {
        setSelectedName(name);
        setCurrentIndex(index);
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            const prevPokemon = list[currentIndex - 1];
            handlePokemonClick(prevPokemon.name, currentIndex - 1);
        }
    };

    const handleNext = () => {
        if (currentIndex < list.length - 1) {
            const nextPokemon = list[currentIndex + 1];
            handlePokemonClick(nextPokemon.name, currentIndex + 1);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
            {/* Decorative pixel art border */}
            <div className="fixed inset-0 pointer-events-none opacity-10">
                <div className="absolute top-0 left-0 w-32 h-32 border-t-8 border-l-8 border-yellow-600"></div>
                <div className="absolute top-0 right-0 w-32 h-32 border-t-8 border-r-8 border-yellow-600"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 border-b-8 border-l-8 border-yellow-600"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 border-b-8 border-r-8 border-yellow-600"></div>
            </div>

            <div className="flex gap-6 p-6 max-w-7xl mx-auto relative">
                {/* Pokedex - Left Panel */}
                <div className="w-80 flex flex-col gap-4">
                    {/* Pokedex Title */}
                    <div className="bg-red-700 rounded-t-2xl p-4 shadow-lg border-b-4 border-red-900">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-blue-400 rounded-full shadow-inner"></div>
                            <div className="w-4 h-4 bg-green-400 rounded-full shadow-inner"></div>
                            <div className="w-4 h-4 bg-yellow-400 rounded-full shadow-inner"></div>
                            <h2 className="text-white font-bold text-xl ml-2 tracking-wider">POKÉDEX</h2>
                        </div>
                    </div>

                    {/* Search Box */}
                    <div className="bg-gray-800 rounded-lg p-3 shadow-lg">
                        <input
                            type="text"
                            placeholder="🔍 Search Trainer..."
                            className="w-full p-2 bg-gray-900 text-green-400 border-2 border-gray-600 rounded-lg font-mono placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Pokemon List - Scrollable */}
                    <div className="bg-gray-900 rounded-lg border-2 border-gray-700 shadow-xl overflow-hidden">
                        <div className="bg-gray-800 p-2 border-b-2 border-gray-700">
                            <p className="text-green-400 text-xs font-mono text-center">
                                {filterPokemon.length} / {list.length} SPECIES
                            </p>
                        </div>
                        <div className="overflow-y-auto" style={{ maxHeight: "calc(100vh - 210px)" }}>
                            {listLoading ? (
                                <div className="flex flex-col items-center justify-center py-12">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400"></div>
                                    <p className="text-green-400 text-sm font-mono mt-4">Loading...</p>
                                </div>
                            ) : filterPokemon.length === 0 ? (
                                <p className="text-gray-500 text-sm text-center py-8 font-mono">
                                    No Pokémon found.
                                </p>
                            ) : (
                                <ul className="divide-y divide-gray-800">
                                    {filterPokemon.map((l, index) => (
                                        <li key={l.name}>
                                            <button
                                                onClick={() => handlePokemonClick(l.name, index)}
                                                className={`w-full px-4 py-3 text-left transition-all duration-200 font-mono text-sm ${selectedName === l.name
                                                    ? "bg-green-500 text-black font-bold shadow-inner"
                                                    : "text-green-400 hover:bg-gray-800 hover:text-green-300"
                                                    }`}
                                            >
                                                <span className="inline-block w-8 text-gray-500">
                                                    #{String(index + 1).padStart(3, '0')}
                                                </span>
                                                <span className="capitalize"> {l.name}</span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>

                {/* Pokemon Display - Right Panel */}
                <div className="flex-1 bg-gray-900 rounded-xl shadow-2xl border-2 border-gray-700 overflow-hidden">
                    {/* Screen Header */}
                    <div className="bg-gray-800 p-3 border-b-2 border-gray-700">
                        <div className="flex items-center justify-between">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            </div>
                            <p className="text-green-400 text-xs font-mono">POKEMON DATA</p>
                            <div className="w-12"></div>
                        </div>
                    </div>

                    {/* Screen Content */}
                    <div className="p-6 bg-black bg-opacity-95">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center h-96">
                                <div className="relative">
                                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-green-500 border-t-transparent"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                                    </div>
                                </div>
                                <p className="mt-6 text-green-400 font-mono text-sm animate-pulse">
                                    ENCOUNTERING POKEMON...
                                </p>
                            </div>
                        ) : !detail ? (
                            <div className="flex flex-col items-center justify-center h-96 text-center">
                                <div className="text-6xl mb-4">⚡</div>
                                <p className="text-green-400 font-mono text-lg">
                                    SELECT A POKEMON
                                </p>
                                <p className="text-gray-600 font-mono text-sm mt-2">
                                    TO START YOUR ADVENTURE
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {/* Navigation Buttons */}
                                <div className="flex justify-between gap-4">
                                    <button
                                        onClick={handlePrevious}
                                        disabled={currentIndex === 0}
                                        className={`flex-1 px-4 py-2 font-mono text-sm font-bold rounded-lg transition-all transform active:scale-95 ${currentIndex === 0
                                            ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                                            : "bg-gray-800 text-yellow-400 hover:bg-gray-700 hover:shadow-lg border border-yellow-600"
                                            }`}
                                    >
                                        ◀ PREVIOUS
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        disabled={currentIndex === list.length - 1}
                                        className={`flex-1 px-4 py-2 font-mono text-sm font-bold rounded-lg transition-all transform active:scale-95 ${currentIndex === list.length - 1
                                            ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                                            : "bg-gray-800 text-yellow-400 hover:bg-gray-700 hover:shadow-lg border border-yellow-600"
                                            }`}
                                    >
                                        NEXT ▶
                                    </button>
                                </div>

                                {/* Pokemon Sprite */}
                                <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-8 border-2 border-gray-700">
                                    <div className="absolute inset-0 opacity-5">
                                        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-green-500"></div>
                                        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-green-500"></div>
                                    </div>
                                    <div className="flex justify-center">
                                        <div className="relative">
                                            <div className="absolute inset-0 bg-green-500 blur-2xl opacity-20 rounded-full"></div>
                                            <img
                                                src={detail.sprites.front_default}
                                                alt={detail.name}
                                                className="w-48 h-48 relative z-10 pixelated"
                                                style={{ imageRendering: "pixelated" }}
                                            />
                                        </div>
                                    </div>
                                    <div className="text-center mt-4">
                                        <h2 className="text-3xl font-bold capitalize text-yellow-400 font-mono tracking-wider">
                                            {detail.name}
                                        </h2>
                                        <div className="flex gap-2 justify-center mt-3">
                                            {detail.types.map((type, index) => (
                                                <span
                                                    key={index}
                                                    className={`px-4 py-1 text-white rounded-full text-xs font-bold uppercase tracking-wide shadow-lg ${typeColors[type.type.name] || "bg-gray-500"
                                                        }`}
                                                >
                                                    {type.type.name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                                        <p className="text-gray-400 font-mono text-xs uppercase tracking-wider">Height</p>
                                        <p className="text-2xl font-bold text-green-400 font-mono">
                                            {detail.height / 10} <span className="text-sm text-gray-500">m</span>
                                        </p>
                                    </div>
                                    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                                        <p className="text-gray-400 font-mono text-xs uppercase tracking-wider">Weight</p>
                                        <p className="text-2xl font-bold text-green-400 font-mono">
                                            {detail.weight / 10} <span className="text-sm text-gray-500">kg</span>
                                        </p>
                                    </div>
                                </div>

                                {/* Base Stats */}
                                <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                                    <h3 className="text-yellow-400 font-mono text-sm font-bold mb-4 uppercase tracking-wider flex items-center gap-2">
                                        <span>⚔️</span> BASE STATS
                                    </h3>
                                    <div className="space-y-3">
                                        {detail.stats.map((stat, index) => (
                                            <div key={index} className="group">
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-gray-400 font-mono text-xs uppercase">
                                                        {stat.stat.name.replace('-', ' ')}
                                                    </span>
                                                    <span className="text-green-400 font-mono text-xs font-bold">
                                                        {stat.base_stat}
                                                    </span>
                                                </div>
                                                <div className="flex-1 bg-gray-900 rounded-full h-2 overflow-hidden">
                                                    <div
                                                        className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-green-500 to-yellow-500"
                                                        style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}