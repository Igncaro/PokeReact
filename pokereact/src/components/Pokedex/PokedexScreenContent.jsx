import { Transition } from '@headlessui/react';
import PokedexImage from './PokedexImage';
import PokedexInfo from './PokedexInfo';

const PokedexScreenContent = ({
  animationClass,
  pokemon,
  description,
  loading,
  isFrontView,
  handleImageClick,
  typeColors,
  typeDarkerColors,
  typeTranslations,
}) => {
  return (
    <div className={`pokedex-main-screen ${animationClass}`}>
      <div className="pokedex-content-frame flex-grow flex flex-col md:flex-row items-center md:items-start md:space-x-8 mb-8">
        <PokedexImage
          pokemon={pokemon}
          isFrontView={isFrontView}
          handleImageClick={handleImageClick}
          Transition={Transition}
        />
        <PokedexInfo
          pokemon={pokemon}
          description={description}
          loading={loading}
          typeColors={typeColors}
          typeDarkerColors={typeDarkerColors}
          typeTranslations={typeTranslations}
        />
      </div>
    </div>
  );
};

export default PokedexScreenContent;