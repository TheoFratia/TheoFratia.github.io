import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { useNavigationType } from "react-router-dom";
import { MathUtils } from "three";

import sakura from "../assets/sakura.mp3";
import { HomeInfo, Loader, TurnControls, TurnHint } from "../components";
import { soundoff, soundon } from "../assets/icons";
import useTurn from "../hooks/useTurn";
import { Avatar, Backdrop, Platform, TechObjects } from "../models";
import { STAGES } from "../components/HomeInfo";

// Mêmes seuils que les règles « Page d'accueil » de index.css
const DESKTOP = 1024;
const SHORT_HEIGHT = 500; // téléphone à l'horizontale
const HINT_HEIGHT = 45;
const NAVBAR_HEIGHT = 70;
const MOBILE_TEXT_HEIGHT = 345; // texte + onglets + consigne

// Cadrage du personnage dans l'espace laissé libre par le texte
const getFraming = ({ width, height }) => {
  if (width > height && width >= 560 && height <= SHORT_HEIGHT) {
    const free = height - NAVBAR_HEIGHT - HINT_HEIGHT;
    return {
      distance: (2.35 * height) / free,
      offsetX: -width * 0.25,
      offsetY: height / 2 - NAVBAR_HEIGHT - free / 2,
    };
  }

  if (width >= DESKTOP)
    return { distance: 3.3, offsetX: -width * 0.2, offsetY: height * 0.03 };

  const free = Math.max(height - NAVBAR_HEIGHT - MOBILE_TEXT_HEIGHT, 200);
  return {
    distance: (2.35 * height) / free,
    offsetX: 0,
    offsetY: height / 2 - NAVBAR_HEIGHT - free / 2,
  };
};

// Décale l'image pour laisser la place au texte (à gauche sur grand écran,
// en bas sinon) et suit légèrement le curseur pour donner de la profondeur
const CameraRig = () => {
  const { camera, size } = useThree();

  useEffect(() => {
    const { width, height } = size;
    const { offsetX, offsetY } = getFraming(size);
    camera.setViewOffset(width, height, offsetX, offsetY, width, height);
  }, [camera, size]);

  useFrame(({ pointer }, delta) => {
    camera.position.set(
      MathUtils.damp(camera.position.x, pointer.x * 0.18, 3, delta),
      MathUtils.damp(camera.position.y, 0.45 + pointer.y * 0.08, 3, delta),
      getFraming(size).distance
    );
    camera.lookAt(0, 0, 0);
  });

  return null;
};

const Home = () => {
  const audioRef = useRef(null);
  const areaRef = useRef();
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isReady, setIsReady] = useState(false);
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
      {showScene && <Canvas
        className='!absolute inset-0'
        dpr={[1, 2]}
        camera={{ fov: 45, near: 0.1, far: 1000, position: [0, 0.45, 3.3] }}
      >
        <Suspense fallback={<Loader />}>
          <CameraRig />
          <hemisphereLight args={["#dff0ff", "#8fa8d8", 1.6]} />
          <directionalLight position={[2, 3, 4]} intensity={2.2} />
          {/* Contre-jour : détache la silhouette du ciel */}
          <directionalLight position={[-3, 3, -4]} intensity={2.5} color='#cfe6ff' />

          <Backdrop turn={turn} stage={stage} />
          <TechObjects turn={turn} />
          <Platform turn={turn} />
          <Avatar turn={turn} step={step} stage={stage} onReady={() => setIsReady(true)} />
        </Suspense>
      </Canvas>}

      <div className='home-text absolute inset-x-4 bottom-16 z-10 flex flex-col gap-5 sm:inset-x-10 lg:inset-x-auto lg:bottom-auto lg:left-[6%] lg:top-1/2 lg:w-[42%] lg:max-w-xl lg:-translate-y-1/2'>
        <HomeInfo stage={stage} direction={direction} />
        <TurnControls stage={stage} goBy={goBy} goTo={goTo} />
      </div>

      {isReady && !hasTurned && (
        <div className='home-hint pointer-events-none absolute bottom-3 left-[calc(50%+1.25rem)] z-10 -translate-x-1/2 lg:left-[70%]'>
          <TurnHint />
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
