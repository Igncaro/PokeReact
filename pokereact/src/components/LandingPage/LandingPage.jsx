import Hinges from "./Hinges";
import StartButton from "./StartButton";
import IndicatorLights from "./IndicatorLights";
import "./landing.css";

const LandingPage = ({ onStart, animationClass }) => {
  return (
    <div className={`full-screen-cover ${animationClass}`}>
      <div className="middle-screen-frame">
        <Hinges />
        <div className="inner-screen flex flex-col items-center justify-center h-full w-full p-8 text-center bg-pokedex-inner-bg">
          <h1 className="text-6xl md:text-8xl font-bold text-gray-800 dark:text-gray-100 mb-6">
            Poke-App
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12">
            Explora la base de datos de Pokémon.
          </p>
          <StartButton onStart={onStart} />
          <IndicatorLights />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
