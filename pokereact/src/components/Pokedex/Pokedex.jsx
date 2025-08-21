import React, { useState, useEffect } from 'react';
import { Transition } from '@headlessui/react';
import PokedexButtons from './PokedexButtons';
import PokedexImage from './PokedexImage';
import PokedexInfo from './PokedexInfo';
import PokedexEvolution from './PokedexEvolution';
import './pokedex.css';

const Pokedex = ({
  pokemon,
  description,
  loading,
  evolutionChainData,
  pokemonList,
  onBack,
  onBackToLanding,
  toggleFavorite,
  isFavorite,
  onPokemonClick,
}) => {
  const [isFrontView, setIsFrontView] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isChangingPokemon, setIsChangingPokemon] = useState(false);

  useEffect(() => {
    setIsOpening(true);
  }, []);

  const handleEvolutionClick = (nextPokemon) => {
    setIsChangingPokemon(true);
    setTimeout(() => {
      onPokemonClick(nextPokemon);
      setIsChangingPokemon(false);
    }, 500);
  };

  const handleImageClick = () => {
    setIsFrontView(!isFrontView);
  };

  const handleBack = () => {
    setIsClosing(true);
    setTimeout(() => {
      onBack();
    }, 500);
  };

  const handleBackToLanding = () => {
    setIsClosing(true);
    setTimeout(() => {
      onBackToLanding();
    }, 500);
  };

  const animationClass = isOpening && !isClosing ? 'opening' : isClosing ? 'closing' : '';
  const changingClass = isChangingPokemon ? 'is-changing' : '';

  return (
    <div className="full-screen-cover pokedex-cover">
      <Transition
        show={isChangingPokemon}
        enter="transition-opacity duration-500"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity duration-300"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div className="pokedex-fade-overlay"></div>
      </Transition>

      <div className={`pokedex-screen ${animationClass} ${changingClass}`}>
        <div className="pokedex-joycon">
          <PokedexButtons
            pokemon={pokemon}
            onBack={handleBack}
            onBackToLanding={handleBackToLanding}
            toggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
          />
        </div>

        <div className="pokedex-main-screen">
          <div className="pokedex-grid-layout">
            <div className="pokedex-col-1">
              <PokedexImage
                pokemon={pokemon}
                isFrontView={isFrontView}
                handleImageClick={handleImageClick}
                Transition={Transition}
              />
              <PokedexEvolution 
                evolutionChainData={evolutionChainData}
                pokemonList={pokemonList}
                onPokemonClick={handleEvolutionClick}
                selectedPokemonName={pokemon ? pokemon.name : ''}
              />
            </div>

            <div className="pokedex-col-2">
              <PokedexInfo
                pokemon={pokemon}
                description={description}
                loading={loading}
                isFavorite={isFavorite}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pokedex;