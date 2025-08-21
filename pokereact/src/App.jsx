import React from "react";
import LandingPage from "./components/LandingPage";
import PokeGrid from "./components/PokeGrid";
import Pokedex from "./components/Pokedex";
import { usePokemonData } from "./hooks/usePokemonData";
import { useAppNavigation } from "./hooks/useAppNavigation";

const App = () => {
  const pokemonData = usePokemonData();
  const { toggleFavorite, favorites, pokemonList } = pokemonData;

  const {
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
  } = useAppNavigation(pokemonData);

  const isSelectedPokemonFavorite = selectedPokemon && favorites.includes(selectedPokemon.name);

  return (
    <>
      <div
        className={`min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 p-4 relative z-10 ${
          isAnimating ? "no-pointer-events" : ""
        }`}
      >
        <PokeGrid
          pokemonList={pokemonData.getPokemonForPage()}
          loading={pokemonData.loading}
          onPokemonClick={showPokedex}
          searchQuery={pokemonData.searchQuery}
          setSearchQuery={pokemonData.setSearchQuery}
          showFavorites={pokemonData.showFavorites}
          setShowFavorites={pokemonData.setShowFavorites}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          onNextPage={() => pokemonData.setOffset((p) => p + pokemonData.limit)}
          onPreviousPage={() => pokemonData.setOffset((p) => Math.max(0, p - pokemonData.limit))}
          onGoToPage={pokemonData.onGoToPage}
          offset={pokemonData.offset}
          limit={pokemonData.limit}
          onBackToLanding={backToLanding}
          totalPokemonCount={pokemonData.filteredPokemon.length}
          isAnimating={isAnimating}
          animationText={animationText}
        />

        {currentPage === "pokedex" && (
          <Pokedex
            pokemon={selectedPokemon}
            description={pokemonDescription}
            loading={descriptionLoading}
            evolutionChainData={evolutionChainData}
            pokemonList={pokemonList}
            onBack={backToPokeGrid}
            onBackToLanding={backToLanding}
            toggleFavorite={toggleFavorite}
            isFavorite={isSelectedPokemonFavorite}
            onPokemonClick={showPokedex}
          />
        )}

        {(currentPage === "landing" || isAnimating) && (
          <LandingPage onStart={startPokeGrid} animationClass={animationClass} />
        )}
      </div>
    </>
  );
};

export default App;