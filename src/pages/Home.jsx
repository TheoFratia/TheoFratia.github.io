import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useNavigationType } from "react-router-dom";

import sakura from "../assets/sakura.mp3";
import { ErrorBoundary, HomeInfo, TapHint, TurnControls, TurnHint } from "../components";
import { soundoff, soundon } from "../assets/icons";
import useTurn from "../hooks/useTurn";
import { STAGES } from "../components/HomeInfo";
import { loadHomeScene } from "../utils/loadHomeScene";

const HomeScene = lazy(loadHomeScene);

const Home = () => {
  const audioRef = useRef(null);
  const areaRef = useRef();
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasTapped, setHasTapped] = useState(false);
  // Préparer la 3D bloque un instant la page : en arrivant d'un autre onglet,
  // on laisse d'abord la barre de navigation finir son animation
  const [showScene, setShowScene] = useState(useNavigationType() !== "PUSH");
  const { turn, step, stage, direction, hasTurned, goBy, goTo } = useTurn(
    STAGES.length,
    areaRef
  );

  useEffect(() => {
    if (showScene) return;
    const timer = setTimeout(() => setShowScene(true), 500);
    return () => clearTimeout(timer);
  }, [showScene]);

  useEffect(() => {
    if (!isPlayingMusic) return;
    audioRef.current ??= new Audio(sakura);
    const audio = audioRef.current;
    audio.volume = 0.4;
    audio.loop = true;
    audio.play();
    return () => audio.pause();
  }, [isPlayingMusic]);

  return (
    <section ref={areaRef} className='home relative w-full overflow-hidden'>
      {/* Sans WebGL ou sans réseau, le texte et les boutons restent utilisables */}
      {showScene && (
        <ErrorBoundary>
          <Suspense fallback={null}>
            <HomeScene
              turn={turn}
              step={step}
              stage={stage}
              onReady={() => setIsReady(true)}
              onTrick={() => setHasTapped(true)}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      <div className='home-text absolute inset-x-4 bottom-16 z-10 flex flex-col gap-5 sm:inset-x-10 lg:inset-x-auto lg:bottom-auto lg:left-[6%] lg:top-1/2 lg:w-[42%] lg:max-w-xl lg:-translate-y-1/2'>
        <HomeInfo stage={stage} direction={direction} />
        <TurnControls stage={stage} goBy={goBy} goTo={goTo} />
      </div>

      {isReady && !(hasTurned && hasTapped) && (
        <div className='home-hint pointer-events-none absolute bottom-3 left-[calc(50%+1.25rem)] z-10 -translate-x-1/2 lg:left-[70%]'>
          {hasTurned ? <TapHint /> : <TurnHint />}
        </div>
      )}

      <div className='home-sound absolute bottom-2 left-2 z-10'>
        <button
          type='button'
          onClick={() => setIsPlayingMusic(!isPlayingMusic)}
          aria-label={isPlayingMusic ? "Couper la musique" : "Lancer la musique"}
        >
          <img
            src={!isPlayingMusic ? soundoff : soundon}
            alt=''
            className='h-10 w-10 object-contain'
          />
        </button>
      </div>
    </section>
  );
};

export default Home;
