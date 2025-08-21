import React, { useRef, useEffect } from 'react';
import SearchBar from './SearchBar';
import Pagination from './Pagination';
import PokemonCard from './PokemonCard';

const PokemonList = ({
  pokemonList,
  loading,
  searchQuery,
  setSearchQuery,
  favorites,
  toggleFavorite,
  onNextPage,
  onPreviousPage,
  onGoToPage,
  offset,
  limit,
  totalPokemonCount,
  isAnimating,
  animationText,
  onPokemonClick,
  showFavorites,
}) => {
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = 0;
    }
  }, [offset, showFavorites]);

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-between mb-2 space-y-4 md:space-y-0 md:space-x-4 w-full">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </div>

      {isAnimating ? (
        <div className="flex-grow flex items-center justify-center p-8 text-center bg-pokedex-inner-bg">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">{animationText}</h1>
        </div>
      ) : (
        <>
          <div
            ref={listRef}
            className="pokemon-list-container overflow-y-scroll max-h-full"
          >
            {loading ? (
              <div className="text-center py-20">
                <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-24 w-24 mb-4 mx-auto"></div>
                <p className="text-xl font-semibold">Cargando Pokémon...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 py-0">
                {pokemonList.length > 0 ? (
                  pokemonList.map((pokemon) => (
                    <PokemonCard
                      key={pokemon.id}
                      pokemon={pokemon}
                      isFavorite={favorites.includes(pokemon.name)}
                      toggleFavorite={toggleFavorite}
                      onPokemonClick={onPokemonClick}
                    />
                  ))
                ) : (
                  <p className="text-center col-span-full text-lg text-gray-500">
                    No se encontraron Pokémon.
                  </p>
                )}
              </div>
            )}
          </div>
          <Pagination
            onNextPage={onNextPage}
            onPreviousPage={onPreviousPage}
            onGoToPage={onGoToPage}
            offset={offset}
            limit={limit}
            totalPokemonCount={totalPokemonCount}
          />
        </>
      )}
    </>
  );
};

export default PokemonList;