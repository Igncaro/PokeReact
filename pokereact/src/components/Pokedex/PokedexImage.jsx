import React, { useState } from 'react';

const PokedexImage = ({ pokemon, isFrontView, handleImageClick, Transition }) => {
  const [isShiny, setIsShiny] = useState(false);

  if (!pokemon || !pokemon.sprites) {
    return (
      <div className="pokedex-image-cavity flex-grow flex items-center justify-center">
        <img src="/pokedex.png" alt="Pokedex" className="h-48 w-48 animate-pulse" />
      </div>
    );
  }

  const getSpriteUrl = () => {
    if (isShiny) {
      return isFrontView ? pokemon.sprites.front_shiny : pokemon.sprites.back_shiny;
    }
    return isFrontView ? pokemon.sprites.front_default : pokemon.sprites.back_default;
  };

  const imageUrl = getSpriteUrl();
  const imageKey = isFrontView ? 'front' : 'back';
  
  const hasShinySprites = pokemon.sprites.front_shiny || pokemon.sprites.back_shiny;
  
  return (
    <div className="pokedex-image-frame flex flex-col items-center">
      {hasShinySprites && (
        <button
          onClick={() => setIsShiny(!isShiny)}
          className={`
            p-2 mb-4 rounded-full text-white font-semibold transition-colors duration-300
            ${isShiny ? 'bg-yellow-400 hover:bg-yellow-500' : 'bg-gray-500 hover:bg-gray-600'}
          `}
        >
          Variocolor: {isShiny ? 'Activado' : 'Desactivado'}
        </button>
      )}

      <div
        className="pokedex-image-cavity flex-grow cursor-pointer"
        onClick={handleImageClick}
      >
        <Transition
          appear={true}
          show={true}
          enter="transition-opacity duration-700"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          {imageUrl ? (
            <img
              key={imageKey}
              src={imageUrl}
              alt={pokemon.name}
              className="w-full h-full object-contain animate-bob"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-center text-white font-pixel p-4">
              Imagen No Disponible
            </div>
          )}
        </Transition>
      </div>
    </div>
  );
};

export default PokedexImage;