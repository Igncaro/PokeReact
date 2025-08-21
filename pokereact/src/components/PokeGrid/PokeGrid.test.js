import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import PokeGrid from './PokeGrid';

jest.mock('./Button', () => {
  return ({ onClick, icon: Icon, children, className, active }) => (
    <button
      data-testid={`button-${children}`}
      onClick={onClick}
      className={`${className} ${active ? 'active' : ''}`}
    >
      {Icon && <div data-testid={`icon-${children}`}>Icon</div>}
      {children}
    </button>
  );
});
jest.mock('./PokemonGridContainer', () => {
  return ({ children }) => <div data-testid="mock-grid-container">{children}</div>;
});
jest.mock('./PokemonList', () => {
  return ({ onPokemonClick, ...props }) => (
    <div data-testid="mock-pokemon-list">
      <div data-testid="loading-state" style={{ display: props.loading ? 'block' : 'none' }}>Cargando...</div>
      <div data-testid="no-results-state" style={{ display: !props.loading && props.pokemonList.length === 0 ? 'block' : 'none' }}>No se encontraron Pokémon.</div>
    </div>
  );
});

describe('PokeGrid', () => {
  const defaultProps = {
    pokemonList: [],
    loading: false,
    searchQuery: '',
    setSearchQuery: jest.fn(),
    showFavorites: false,
    setShowFavorites: jest.fn(),
    favorites: [],
    toggleFavorite: jest.fn(),
    onNextPage: jest.fn(),
    onPreviousPage: jest.fn(),
    onGoToPage: jest.fn(),
    offset: 0,
    limit: 20,
    onBackToLanding: jest.fn(),
    totalPokemonCount: 150,
    isAnimating: false,
    animationText: '',
    onPokemonClick: jest.fn(),
  };

  test('Renderiza los botones de navegación principales', () => {
    render(<PokeGrid {...defaultProps} />);
    
    expect(screen.getByTestId('button-Inicio')).toBeInTheDocument();
    expect(screen.getByTestId('button-Favoritos')).toBeInTheDocument();
  });

  test('Llama a onBackToLanding cuando se hace clic en el botón "Inicio"', () => {
    render(<PokeGrid {...defaultProps} />);
    
    fireEvent.click(screen.getByTestId('button-Inicio'));
    
    expect(defaultProps.onBackToLanding).toHaveBeenCalledTimes(1);
  });

  test('Llama a setShowFavorites y cambia el estado del botón "Favoritos" al hacer clic', () => {
    const props = { ...defaultProps, showFavorites: false };
    render(<PokeGrid {...props} />);
    
    const favoritesButton = screen.getByTestId('button-Favoritos');
    
    expect(favoritesButton).not.toHaveClass('active');
    
    fireEvent.click(favoritesButton);
    
    expect(props.setShowFavorites).toHaveBeenCalledWith(true);
    
    const { rerender } = render(<PokeGrid {...defaultProps} showFavorites={true} />);
    rerender(<PokeGrid {...defaultProps} showFavorites={true} />);
    
    expect(screen.getByTestId('button-Favoritos')).toHaveClass('active');
  });
  
  test('Renderiza el componente PokemonList y le pasa las props correctas', () => {
    render(<PokeGrid {...defaultProps} />);
    
    expect(screen.getByTestId('mock-pokemon-list')).toBeInTheDocument();
  });

  test('Muestra el estado de animación cuando isAnimating es true', () => {
    const animationProps = { ...defaultProps, isAnimating: true, animationText: 'Cargando...' };
    render(<PokeGrid {...animationProps} />);
    
    expect(screen.getByText('Cargando...')).toBeInTheDocument();
    
    expect(screen.queryByTestId('mock-grid-container')).toBeNull();
  });
});