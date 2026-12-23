import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { MathUtils } from "three";

import { Avatar, Backdrop, Platform, preloadAvatar, TechObjects, Vortex } from ".";
import { prepareRender } from "../utils/prepareRender";
import { createBody } from "./body";

preloadAvatar();

// Mêmes seuils que les règles « Page d'accueil » de index.css
const DESKTOP = 1024;
const SHORT_HEIGHT = 500; // téléphone à l'horizontale
const HINT_HEIGHT = 45;
const NAVBAR_HEIGHT = 70;
const TEXT_OVERLAP = 14; // le socle peut passer un peu derrière le texte
const PLATFORM_FIT = 2.25; // recul pour voir le socle entier en largeur

// Cadrage du personnage dans l'espace laissé libre par le texte
const getFraming = ({ width, height }, textHeight) => {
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

  const free = Math.max(height - NAVBAR_HEIGHT - textHeight + TEXT_OVERLAP, 150);
  return {
    distance: Math.max((2.35 * height) / free, (PLATFORM_FIT * height) / width),
    offsetX: 0,
    offsetY: height / 2 - NAVBAR_HEIGHT - free / 2,
  };
};

// Décale l'image pour laisser la place au texte (à gauche sur grand écran,
// en bas sinon) et suit légèrement le curseur pour donner de la profondeur
const CameraRig = ({ body, textHeight }) => {
  const { camera, size } = useThree();
  const base = useRef({ x: 0, y: 0.45, height: 0 });

  useEffect(() => {
    const { width, height } = size;
    const { offsetX, offsetY } = getFraming(size, textHeight);
    camera.setViewOffset(width, height, offsetX, offsetY, width, height);
  }, [camera, size, textHeight]);

  useFrame(({ pointer }, delta) => {
    const { current } = base;
    current.x = MathUtils.damp(current.x, pointer.x * 0.18, 3, delta);
    current.y = MathUtils.damp(current.y, 0.45 + pointer.y * 0.08, 3, delta);
    // Elle recule et monte avec les sauts, pour garder le personnage entier,
    // et tressaute à peine quand le socle encaisse une réception
    const height = (current.height = MathUtils.damp(current.height, body.height, 9, delta));
    const rise = height * 0.55 - body.dip * 0.4;
    camera.position.set(
      current.x,
      current.y + rise,
      getFraming(size, textHeight).distance * (1 + height * 0.3)
    );
    camera.lookAt(0, rise, 0);
  });

  return null;
};

/** Tout ce qui dépend de three.js : chargé à part, seulement sur l'accueil. */
const HomeScene = ({ turn, step, stage, textHeight, onReady, onTrick }) => {
  const [body] = useState(createBody);
  const [compiled, setCompiled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [maxDpr, setMaxDpr] = useState(2);

  return (
    <Canvas
      className={`!absolute inset-0 transition-opacity duration-500 ${compiled ? "" : "opacity-0"}`}
      dpr={[1, maxDpr]}
      camera={{ fov: 45, near: 0.1, far: 100, position: [0, 0.45, 3.3] }}
      // La carte graphique prépare le décor en arrière-plan : la page reste
      // fluide, et rien ne s'affiche avant d'être prêt
      frameloop={compiled ? "always" : "never"}
      onCreated={({ gl, scene, camera }) =>
        prepareRender(gl, scene, camera).then(() => setCompiled(true))
      }
    >
      {/* Appareil trop lent : on baisse la définition plutôt que la fluidité */}
      <PerformanceMonitor onDecline={() => setMaxDpr((dpr) => Math.max(1, dpr - 0.5))} />
      <CameraRig body={body} textHeight={textHeight} />
      <hemisphereLight args={["#dff0ff", "#8fa8d8", 1.6]} />
      <directionalLight position={[2, 3, 4]} intensity={2.2} />
      {/* Contre-jour : détache la silhouette du ciel */}
      <directionalLight position={[-3, 3, -4]} intensity={2.5} color='#cfe6ff' />

      <Backdrop turn={turn} stage={stage} />
      <Platform turn={turn} body={body} />
      <TechObjects turn={turn} body={body} />
      <Vortex loading={loading} />
      <Suspense fallback={null}>
        <Avatar
          turn={turn}
          body={body}
          step={step}
          stage={stage}
          onShown={() => setLoading(false)}
          onReady={onReady}
          onTrick={onTrick}
        />
      </Suspense>
    </Canvas>
  );
};

export default HomeScene;
