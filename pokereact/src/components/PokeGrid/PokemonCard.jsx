import { Heart } from 'lucide-react';

const typeColors = {
  normal: 'bg-gray-400',
  fire: 'bg-red-500',
  water: 'bg-blue-500',
  grass: 'bg-green-500',
  electric: 'bg-yellow-400',
  ice: 'bg-blue-200',
  fighting: 'bg-red-700',
  poison: 'bg-purple-600',
  ground: 'bg-yellow-700',
  flying: 'bg-indigo-300',
  psychic: 'bg-pink-500',
  bug: 'bg-lime-500',
  rock: 'bg-gray-600',
  ghost: 'bg-indigo-600',
  dragon: 'bg-indigo-700',
  steel: 'bg-gray-500',
  dark: 'bg-gray-800',
  fairy: 'bg-pink-300',
};

const typeDarkerColors = {
  normal: 'border-gray-600',
  fire: 'border-red-700',
  water: 'border-blue-700',
  grass: 'border-green-700',
  electric: 'border-yellow-600',
  ice: 'border-blue-400',
  fighting: 'border-red-900',
  poison: 'border-purple-800',
  ground: 'border-yellow-900',
  flying: 'border-indigo-500',
  psychic: 'border-pink-700',
  bug: 'border-lime-700',
  rock: 'border-gray-800',
  ghost: 'border-indigo-800',
  dragon: 'border-indigo-900',
  steel: 'border-gray-700',
  dark: 'border-gray-900',
  fairy: 'border-pink-500',
};

const typeTranslations = {
  normal: 'Normal',
  fire: 'Fuego',
  water: 'Agua',
  grass: 'Planta',
  electric: 'Eléctrico',
  ice: 'Hielo',
  fighting: 'Lucha',
  poison: 'Veneno',
  ground: 'Tierra',
  flying: 'Volador',
  psychic: 'Psíquico',
  bug: 'Bicho',
  rock: 'Roca',
  ghost: 'Fantasma',
  dragon: 'Dragón',
  steel: 'Acero',
  dark: 'Siniestro',
  fairy: 'Hada',
};

const PokemonCard = ({ pokemon, isFavorite, toggleFavorite, onPokemonClick }) => {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(pokemon.name);
  };

  const handleCardClick = () => {
    onPokemonClick(pokemon);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative bg-white dark:bg-gray-700 rounded-xl shadow-md transition-all duration-300 cursor-pointer p-4 flex flex-col items-center hover:scale-105"
    >
      <div 
        className="absolute top-8 left-0 p-2 pl-4 rounded-tl-xl text-xs font-bold text-white bg-blue-500"
        style={{ 
          transform: 'translateY(-100%)',
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 80%, 0% 100%)',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}
      >
        <span>#{String(pokemon.id).padStart(3, '0')}</span>
      </div>

      <button
        onClick={handleFavoriteClick}
        className="absolute top-2 right-2 p-1 rounded-full text-red-500 transition-transform hover:scale-125 z-10"
      >
        <Heart size={24} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>
      
      <img 
        src={pokemon.image} 
        alt={pokemon.name} 
        className="w-24 h-24 mb-2 group-hover:animate-bob transition-all duration-300" 
      />
      
      <h2 className="text-xl font-semibold capitalize text-gray-800 dark:text-gray-100">{pokemon.name}</h2>
      <div className="flex flex-wrap justify-center space-x-2 mt-2 w-full">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className={`px-2 py-1 text-xs font-semibold rounded-full text-white text-center border-2 ${typeColors[type]} ${typeDarkerColors[type]}`}
            style={{ 
              marginBottom: '0.25rem', 
              textShadow: '1px 1px 0px rgba(0,0,0,0.2)' 
            }}
          >
            {typeTranslations[type] || type}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PokemonCard;