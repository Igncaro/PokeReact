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

const PokedexInfo = ({
  pokemon,
  description,
  loading,
  isFavorite,
}) => {
  if (loading) {
    return (
      <div className="pokedex-info flex-grow flex items-center justify-center">
        <p className="text-white text-lg font-pokemon">Cargando...</p>
      </div>
    );
  }

  if (!pokemon) {
    return (
      <div className="pokedex-info flex-grow flex items-center justify-center">
        <img
          src="/loading.gif"
          alt="Loading..."
          className="h-24 w-24 object-contain"
        />
      </div>
    );
  }

  const name = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
  const paddedId = `#${String(pokemon.id).padStart(3, '0')}`;

  return (
    <div className="pokedex-info flex flex-col justify-between h-full space-y-2">
      <div className="flex justify-between items-center text-white">
        <h1 className="font-pokemon text-2xl md:text-3xl">{name}</h1>
        <span className="font-pokedex text-lg md:text-xl">{paddedId}</span>
      </div>

      <p className="font-pixel text-white text-sm md:text-base">
        {description || "No se encontró descripción."}
      </p>

      <div className="flex flex-col space-y-2">
        <div>
          <h2 className="text-white font-pokemon text-lg">Tipos:</h2>
          <div className="flex flex-wrap gap-2">
            {pokemon.types.map((typeInfo, index) => {
              const typeName = typeInfo.type.name;
              return (
                <span
                  key={index}
                  className={`px-3 py-1 rounded-full text-sm font-semibold border-2 ${typeColors[typeName]} ${typeDarkerColors[typeName]}`}
                >
                  {typeTranslations[typeName] || typeName}
                </span>
              );
            })}
          </div>
        </div>
        
        <div className="flex justify-between text-white font-pixel text-sm md:text-base pt-2">
          <div>
            <p>Altura: {(pokemon.height / 10).toFixed(1)} m</p>
          </div>
          <div>
            <p>Peso: {(pokemon.weight / 10).toFixed(1)} kg</p>
          </div>
        </div>
      </div>

      {isFavorite && (
        <div className="text-center font-pokemon text-yellow-300 text-sm mb-2">
          ¡Este Pokémon es uno de tus favoritos!
        </div>
      )}

    </div>
  );
};

export default PokedexInfo;