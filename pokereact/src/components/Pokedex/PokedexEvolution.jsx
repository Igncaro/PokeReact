const getPokemonData = (pokemonName, pokemonList) => {
  return pokemonList.find(p => p.name === pokemonName);
};

const parseEvolutionChain = (chainNode, pokemonList, chain = []) => {
  const pokemonName = chainNode.species.name;
  const pokemonData = getPokemonData(pokemonName, pokemonList);
  chain.push({
    name: pokemonName,
    image: pokemonData ? pokemonData.image : null,
  });

  if (chainNode.evolves_to && chainNode.evolves_to.length > 0) {
    for (const evolution of chainNode.evolves_to) {
      parseEvolutionChain(evolution, pokemonList, chain);
    }
  }

  return chain;
};

const PokedexEvolution = ({ evolutionChainData, pokemonList, onPokemonClick, selectedPokemonName }) => {
  if (!evolutionChainData) {
    return null;
  }

  const fullChain = parseEvolutionChain(evolutionChainData.chain, pokemonList);

  return (
    <div className="mt-4 p-4 rounded-xl shadow-inner-dark pokedex-evolution-container">
      <h2 className="text-white font-pokemon text-center text-lg mb-4">Cadena de Evolución</h2>
      <div className="flex justify-center items-center space-x-4">
        {fullChain.map((pokemon, index) => (
          <div
            key={index}
            className={`
              flex flex-col items-center cursor-pointer transition-transform duration-200
              ${pokemon.name === selectedPokemonName ? 'pokedex-evolution-card-active' : 'pokedex-evolution-card'}
            `}
            onClick={() => onPokemonClick({ name: pokemon.name })}
          >
            <img 
              src={pokemon.image} 
              alt={pokemon.name} 
              className="w-16 h-16 object-contain"
            />
            <span className="text-white font-pixel text-xs mt-1 capitalize">{pokemon.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PokedexEvolution;