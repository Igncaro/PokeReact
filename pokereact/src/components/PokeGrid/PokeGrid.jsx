import { Heart, Home } from 'lucide-react';
import Button from './Button'; 
import PokemonGridContainer from './PokemonGridContainer'; 
import PokemonList from './PokemonList';
import "./poke-grid.css";

const PokeGrid = ({
  pokemonList,
  loading,
  searchQuery,
  setSearchQuery,
  showFavorites,
  setShowFavorites,
  favorites,
  toggleFavorite,
  onNextPage,
  onPreviousPage,
  onGoToPage,
  offset,
  limit,
  onBackToLanding,
  totalPokemonCount,
  isAnimating,
  animationText,
  onPokemonClick,
}) => {
  return (
    <div className="full-screen-cover">
      <div className="middle-screen-frame">
        <div className="grid grid-cols-[15%_85%] w-full h-full p-pokedex-padding items-start">
          <div className="pt-4 flex flex-col items-center space-y-8">
            <Button onClick={onBackToLanding} icon={Home} className="w-40">
              Inicio
            </Button>
            
            <Button 
              onClick={() => setShowFavorites(!showFavorites)} 
              icon={Heart} 
              active={showFavorites}
              className="w-40"
            >
              Favoritos
            </Button>
          </div>
          
          <PokemonGridContainer>
            <PokemonList
              pokemonList={pokemonList}
              loading={loading}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              onNextPage={onNextPage}
              onPreviousPage={onPreviousPage}
              onGoToPage={onGoToPage}
              offset={offset}
              limit={limit}
              totalPokemonCount={totalPokemonCount}
              isAnimating={isAnimating}
              animationText={animationText}
              onPokemonClick={onPokemonClick}
            />
          </PokemonGridContainer>
        </div>
      </div>
    </div>
  );
};

export default PokeGrid;