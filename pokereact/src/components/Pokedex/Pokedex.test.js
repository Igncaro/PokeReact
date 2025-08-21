import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import Pokedex from './Pokedex';

jest.mock('./PokedexButtons', () => {
  return ({ onBack, onBackToLanding, toggleFavorite, isFavorite }) => (
    <div data-testid="mock-pokedex-buttons">
      <button onClick={onBack} data-testid="back-button">Back</button>
      <button onClick={onBackToLanding} data-testid="back-to-landing-button">Landing</button>
      <button onClick={() => toggleFavorite('bulbasaur')} data-testid="favorite-button">Favorite</button>
    </div>
  );
});

jest.mock('./PokedexImage', () => {
  return ({ pokemon, isFrontView, handleImageClick }) => (
    <div data-testid="mock-pokedex-image" onClick={handleImageClick}>
      {pokemon ? (
        <img
          src={isFrontView ? pokemon.sprites.front_default : pokemon.sprites.back_default}
          alt={pokemon.name}
        />
      ) : (
        <span>No Pokémon</span>
      )}
    </div>
  );
});

jest.mock('./PokedexInfo', () => {
  return ({ pokemon, description, loading }) => (
    <div data-testid="mock-pokedex-info">
      {loading ? 'Loading...' : `Info: ${pokemon.name}`}
    </div>
  );
});

jest.mock('./PokedexEvolution', () => {
  return ({ evolutionChainData, onPokemonClick }) => (
    <div data-testid="mock-pokedex-evolution">
      <button onClick={() => onPokemonClick({ name: 'ivysaur' })} data-testid="evolution-button">Evolve</button>
    </div>
  );
});

jest.mock('@headlessui/react', () => ({
  Transition: ({ children, show }) => (show ? children : null),
}));

beforeAll(() => {
  jest.useFakeTimers();
});

afterAll(() => {
  jest.useRealTimers();
});

describe('Pokedex', () => {
  const mockPokemon = {
    name: 'bulbasaur',
    id: 1,
    sprites: {
      front_default: 'url-front-bulbasaur',
      back_default: 'url-back-bulbasaur',
      front_shiny: 'url-shiny-bulbasaur',
      back_shiny: 'url-shiny-back-bulbasaur',
    },
    types: [{ type: { name: 'grass' } }, { type: { name: 'poison' } }],
    height: 7,
    weight: 69,
  };

  const mockEvolutionChain = {
    chain: {
      species: { name: 'bulbasaur' },
      evolves_to: [{ species: { name: 'ivysaur' } }]
    }
  };

  const defaultProps = {
    pokemon: mockPokemon,
    description: 'A mock description.',
    loading: false,
    evolutionChainData: mockEvolutionChain,
    pokemonList: [mockPokemon, { name: 'ivysaur', id: 2 }],
    onBack: jest.fn(),
    onBackToLanding: jest.fn(),
    toggleFavorite: jest.fn(),
    isFavorite: false,
    onPokemonClick: jest.fn(),
  };

  test('Renderiza los componentes principales y aplica la animación de apertura', () => {
    render(<Pokedex {...defaultProps} />);

    const pokedexScreen = screen.getByTestId('mock-pokedex-buttons').parentElement.parentElement;
    expect(pokedexScreen).toHaveClass('opening');

    expect(screen.getByTestId('mock-pokedex-buttons')).toBeInTheDocument();
    expect(screen.getByTestId('mock-pokedex-image')).toBeInTheDocument();
    expect(screen.getByTestId('mock-pokedex-info')).toBeInTheDocument();
    expect(screen.getByTestId('mock-pokedex-evolution')).toBeInTheDocument();
  });

  test('Cambia la vista de la imagen (frente/espalda) al hacer clic', () => {
    render(<Pokedex {...defaultProps} />);
    const imageComponent = screen.getByTestId('mock-pokedex-image');

    expect(imageComponent.firstChild.getAttribute('src')).toBe(mockPokemon.sprites.front_default);

    fireEvent.click(imageComponent);
    expect(imageComponent.firstChild.getAttribute('src')).toBe(mockPokemon.sprites.back_default);

    fireEvent.click(imageComponent);
    expect(imageComponent.firstChild.getAttribute('src')).toBe(mockPokemon.sprites.front_default);
  });

  test('Llama a onBack y aplica la animación de cierre', () => {
    const { rerender } = render(<Pokedex {...defaultProps} />);
    
    fireEvent.click(screen.getByTestId('back-button'));
    
    act(() => {
      jest.advanceTimersByTime(500);
    });
    
    expect(defaultProps.onBack).toHaveBeenCalledTimes(1);
    
    rerender(<Pokedex {...defaultProps} />);
    const pokedexScreen = screen.getByTestId('mock-pokedex-buttons').parentElement.parentElement;
    expect(pokedexScreen).toHaveClass('closing');
  });

  test('Llama a onPokemonClick y aplica animación de cambio al hacer clic en un Pokémon de la evolución', () => {
    render(<Pokedex {...defaultProps} />);
    
    fireEvent.click(screen.getByTestId('evolution-button'));
    
    act(() => {
      jest.advanceTimersByTime(500);
    });
    
    expect(defaultProps.onPokemonClick).toHaveBeenCalledWith({ name: 'ivysaur' });
  });
});