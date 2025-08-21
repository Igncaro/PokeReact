import PokedexButtons from './PokedexButtons';

const PokedexJoycons = ({ animationClass, onBack, onBackToLanding, toggleFavorite, isFavorite }) => {
  return (
    <>
      <div className={`pokedex-joycon left-joycon ${animationClass}`}>
        <PokedexButtons
          onBack={onBack}
          onBackToLanding={onBackToLanding}
          toggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
        />
      </div>
      <div className={`pokedex-joycon right-joycon ${animationClass}`}></div>
    </>
  );
};

export default PokedexJoycons;