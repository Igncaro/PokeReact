import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import LandingPage from './LandingPage';

jest.mock('./Hinges', () => {
  return () => <div data-testid="mock-hinges" />;
});
jest.mock('./StartButton', () => {
  return ({ onStart }) => <button data-testid="mock-start-button" onClick={onStart}>Comenzar</button>;
});
jest.mock('./IndicatorLights', () => {
  return () => <div data-testid="mock-lights" />;
});

beforeAll(() => {
  jest.useFakeTimers();
});

afterAll(() => {
  jest.useRealTimers();
});

describe('LandingPage', () => {
  test('Renderiza el texto principal y los componentes hijos', () => {
    const mockOnStart = jest.fn();

    render(<LandingPage onStart={mockOnStart} animationClass="" />);

    expect(screen.getByText('Poke-App')).toBeInTheDocument();
    expect(screen.getByText('Explora la base de datos de Pokémon.')).toBeInTheDocument();
    
    expect(screen.getByTestId('mock-hinges')).toBeInTheDocument();
    expect(screen.getByTestId('mock-start-button')).toBeInTheDocument();
    expect(screen.getByTestId('mock-lights')).toBeInTheDocument();
  });

  test('Llama a la función onStart cuando se hace clic en el botón', () => {
    const mockOnStart = jest.fn();
    render(<LandingPage onStart={mockOnStart} animationClass="" />);
    
    const startButton = screen.getByTestId('mock-start-button');
    fireEvent.click(startButton);
    
    expect(mockOnStart).toHaveBeenCalledTimes(1);
  });

  test('Aplica la clase de animación correcta para la transición de cierre', () => {
    const mockOnStart = jest.fn();
    
    const { container } = render(<LandingPage onStart={mockOnStart} animationClass="screen-close" />);

    expect(container.firstChild).toHaveClass('screen-close');
  });
});