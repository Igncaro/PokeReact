import { AiOutlineHome, AiFillHeart } from 'react-icons/ai';
import { BsArrowReturnLeft } from 'react-icons/bs';

const PokedexButtons = ({ pokemon, onBack, onBackToLanding, toggleFavorite, isFavorite }) => {
  const handleFavoriteClick = () => {
    if (pokemon) {
      toggleFavorite(pokemon.name);
    }
  };
  
  return (
    <div className="pokedex-buttons-container flex flex-col justify-evenly h-full p-4">
      <div className="button-cavity mb-4">
        <button
          className="pokedex-button home-button flex items-center justify-center"
          onClick={onBackToLanding}
        >
          <AiOutlineHome size={24} />
        </button>
      </div>

      <div className="button-cavity mb-4">
        <button
          className="pokedex-button return-button flex items-center justify-center"
          onClick={onBack}
        >
          <BsArrowReturnLeft size={24} />
        </button>
      </div>

      <div className="button-cavity mb-4">
        <button
          className={`pokedex-button favorite-button flex items-center justify-center ${
            isFavorite ? 'is-favorite bg-red-500' : 'bg-gray-500'
          }`}
          onClick={handleFavoriteClick}
        >
          <AiFillHeart size={24} color={isFavorite ? 'white' : 'white'} />
        </button>
      </div>
    </div>
  );
};

export default PokedexButtons;