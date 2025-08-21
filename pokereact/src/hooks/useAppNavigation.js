import { useState, useEffect, useCallback } from "react";

export const useAppNavigation = (pokemonData) => {
  const { fetchAllPokemon, pokemonList, setSearchQuery } = pokemonData;

  const [currentPage, setCurrentPage] = useState("landing");
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [pokemonDescription, setPokemonDescription] = useState("");
  const [descriptionLoading, setDescriptionLoading] = useState(false);
  const [evolutionChainData, setEvolutionChainData] = useState(null);

  const [animationClass, setAnimationClass] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationText, setAnimationText] = useState("");

  useEffect(() => {
    if (currentPage === "pokegrid" && pokemonList.length === 0) {
      fetchAllPokemon();
    }
  }, [currentPage, pokemonList.length, fetchAllPokemon]);

  useEffect(() => {
    if (currentPage === 'pokegrid') {
      setSearchQuery('');
    }
  }, [currentPage, setSearchQuery]);

  const showPokedex = useCallback(async (pokemon) => {
    setDescriptionLoading(true);
    setPokemonDescription("");
    setEvolutionChainData(null);
    
    try {
      const responseDetail = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemon.name}`
      );
      const dataDetail = await responseDetail.json();
      
      const responseSpecies = await fetch(
        `https://pokeapi.co/api/v2/pokemon-species/${dataDetail.id}`
      );
      const dataSpecies = await responseSpecies.json();
      
      const es = dataSpecies.flavor_text_entries.find((e) => e.language.name === "es");
      setPokemonDescription(
        es ? es.flavor_text.replace(/\n/g, " ") : "No se encontró descripción."
      );
      
      if (dataSpecies.evolution_chain?.url) {
        const evolutionResponse = await fetch(dataSpecies.evolution_chain.url);
        const evolutionData = await evolutionResponse.json();
        setEvolutionChainData(evolutionData);
      }
      
      setSelectedPokemon(dataDetail);
      setCurrentPage("pokedex");
      
    } catch (err) {
      console.error("Error fetching pokemon details:", err);
      setPokemonDescription("Error cargando descripción.");
    } finally {
      setDescriptionLoading(false);
    }
  }, []);

  const startPokeGrid = useCallback(() => {
    setIsAnimating(true);
    setAnimationClass("screen-close");
    setAnimationText("Iniciando...");

    setTimeout(() => {
      setCurrentPage("pokegrid");
      setIsAnimating(false);
      setAnimationText("");
      setAnimationClass("");
    }, 1500);
  }, []);

  const backToLanding = useCallback(() => {
    setIsAnimating(true);
    setAnimationClass("screen-open");
    setAnimationText("Apagando...");

    setTimeout(() => {
      setCurrentPage("landing");
      setSelectedPokemon(null);
      setIsAnimating(false);
      setAnimationText("");
      setAnimationClass("");
    }, 1500);
  }, []);

  const backToPokeGrid = useCallback(() => {
    setCurrentPage("pokegrid");
    setSelectedPokemon(null);
    setPokemonDescription("");
    setEvolutionChainData(null);
  }, []);

  return {
    currentPage,
    selectedPokemon,
    pokemonDescription,
    descriptionLoading,
    evolutionChainData,
    animationClass,
    isAnimating,
    animationText,
    showPokedex,
    startPokeGrid,
    backToLanding,
    backToPokeGrid,
  };
};