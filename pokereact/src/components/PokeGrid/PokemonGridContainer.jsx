const PokemonGridContainer = ({ children }) => {
  return (
    <div className="h-full flex justify-end">
      <div className="screen-frame poke-screen-frame-style w-full h-full flex flex-col justify-between p-pokedex-padding">
        <div className="poke-inner-frame-style w-full h-full flex flex-col justify-between p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default PokemonGridContainer;