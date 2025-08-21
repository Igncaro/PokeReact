import { useState, useEffect, useCallback } from "react";

export const usePokemonData = (limit = 30) => {
    const [pokemonList, setPokemonList] = useState([]);
    const [filteredPokemon, setFilteredPokemon] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem("poke-favorites");
        return saved ? JSON.parse(saved) : [];
    });
    const [showFavorites, setShowFavorites] = useState(false);
    const [offset, setOffset] = useState(0);
    
    const fetchAllPokemon = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1302");
            const data = await response.json();

            const detailedPokemonPromises = data.results.map(async (p) => {
                const detailResponse = await fetch(p.url);
                const detailData = await detailResponse.json();
                return {
                    id: detailData.id,
                    name: detailData.name,
                    image: detailData.sprites.front_default,
                    types: detailData.types.map((t) => t.type.name),
                    height: detailData.height,
                    weight: detailData.weight,
                };
            });

            const detailedPokemon = await Promise.all(detailedPokemonPromises);
            setPokemonList(detailedPokemon);
        } catch (err) {
            console.error("Error fetching pokemon:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let currentList = showFavorites
            ? pokemonList.filter((p) => favorites.includes(p.name))
            : pokemonList;

        if (searchQuery) {
            currentList = currentList.filter((p) =>
                p.name.includes(searchQuery.toLowerCase())
            );
        }
        setFilteredPokemon(currentList);
        setOffset(0);
    }, [searchQuery, showFavorites, pokemonList, favorites]);

    useEffect(() => {
        setSearchQuery("");
    }, [showFavorites]);

    useEffect(() => {
        localStorage.setItem("poke-favorites", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (pokemonName) => {
        setFavorites((prev) =>
            prev.includes(pokemonName)
                ? prev.filter((n) => n !== pokemonName)
                : [...prev, pokemonName]
        );
    };

    const getPokemonForPage = () => {
        const start = offset;
        const end = offset + limit;
        return filteredPokemon.slice(start, end);
    };

    const onGoToPage = (pageNumber) => {
        const newOffset = (pageNumber - 1) * limit;
        setOffset(newOffset);
    };

    return {
        pokemonList,
        filteredPokemon,
        loading,
        searchQuery,
        setSearchQuery,
        favorites,
        toggleFavorite,
        showFavorites,
        setShowFavorites,
        offset,
        setOffset,
        getPokemonForPage,
        fetchAllPokemon,
        limit,
        onGoToPage,
    };
};