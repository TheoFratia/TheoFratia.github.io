import { useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Color } from "three";

import skyScene from "../assets/3d/sky.glb";
import { prefersReducedMotion } from "../utils/motion";

// Une ambiance par texte : plein jour, heure dorée, crépuscule
const MOODS = ["#ffffff", "#ffb27d", "#8f86ee"].map((c) => new Color(c));

// 3D Model from: https://sketchfab.com/3d-models/phoenix-bird-844ba0cf144a413ea92c779f18912042
export function Sky({ turn, stage }) {
  const { scene } = useGLTF(skyScene);
  const skyRef = useRef();
  const drift = useRef(0);
  const reduced = useMemo(prefersReducedMotion, []);

  const material = useMemo(() => {
    let found;
    scene.traverse((o) => {
      if (o.isMesh) found = o.material;
    });
    // Seule la texture compte : l'éclairage du personnage délavait le ciel
    found.color.set("black");
    found.metalness = 0;
    found.roughness = 1;
    found.toneMapped = false;
    return found;
  }, [scene]);

  useFrame((_, delta) => {
    if (!reduced) drift.current += delta * 0.008;
    // Le ciel accompagne le personnage, plus lentement, pour la profondeur
    skyRef.current.rotation.y = drift.current - turn.value * 0.9;
    material.emissive.lerp(MOODS[stage], 1 - Math.exp(-2.5 * delta));
  });

  return (
    <group ref={skyRef}>
      <primitive object={scene} />
    </group>
  );
}
