import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, MathUtils, Vector3 } from "three";

import { prefersReducedMotion } from "../utils/motion";
import { createTechGeometries } from "./techGeometry";

let geometries;
const getGeometries = () => (geometries ??= createTechGeometries());

// Boucle suivie par les objets. Les étapes évitent le visage du personnage,
// le texte et la barre de navigation.
const loop = (points) =>
  new CatmullRomCurve3(points.map((p) => new Vector3(...p)), true, "catmullrom", 0.5);

const WIDE_LOOP = loop([
  [1.4, 0.85, -1.2],
  [1.5, -0.4, -1.8],
  [0.6, 3.2, -5],
  [-1.3, 0.75, -1.6],
  [-4, 1.35, -2.4],
  [-3.4, -2.05, -2.4],
]);

const TALL_LOOP = loop([
  [0.85, 0.8, -1.6],
  [0.85, -0.35, -1.8],
  [0, 3.6, -5],
  [-0.85, 0.6, -1.6],
  [-0.85, -0.5, -1.8],
  [0, -3.5, -4],
]);

// Dépassement élastique à l'arrivée, comme un objet qu'on lance
const backOut = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

/** Objets du développeur mobile, qui tournent autour du personnage avec lui. */
export function TechObjects({ turn, body }) {
  const items = useRef([]);
  const age = useRef(0);
  const shapes = useMemo(getGeometries, []);
  const reduced = useMemo(prefersReducedMotion, []);
  const wide = useThree(({ size }) => size.width > size.height);
  const path = wide ? WIDE_LOOP : TALL_LOOP;
  const scale = wide ? 0.85 : 0.55;

  useFrame(({ clock }, delta) => {
    // Ils jaillissent du socle quand le personnage touche le sol
    if (body.landings) age.current += reduced ? 10 : Math.min(delta, 0.05);
    const t = reduced ? 0 : clock.elapsedTime;

    items.current.forEach((item, i) => {
      const entrance = MathUtils.clamp((age.current - i * 0.07) / 0.8, 0, 1);
      item.visible = entrance > 0;
      if (!item.visible) return;

      // 6 objets, 3 textes : chaque tour avance de deux étapes
      const progress = MathUtils.euclideanModulo(
        i / shapes.length - turn.value / 3, 1
      );
      path.getPoint(progress, item.position);
      const out = backOut(entrance);
      const distance = item.position.length();
      item.position.multiplyScalar(out);
      item.position.y -= (1 - entrance) ** 2 * 0.9;
      item.scale.setScalar(scale * Math.max(out, 0.001));

      // L'onde de choc d'une réception les secoue en les atteignant
      const shock = body.sinceLanding - distance * 0.09;
      const kick =
        entrance === 1 && shock > 0 && shock < 1.2
          ? Math.sin(shock * 13) * Math.exp(-shock * 4.5)
          : 0;
      item.position.y += Math.sin(t * 0.9 + i * 1.7) * 0.07 + kick * 0.16;
      item.rotation.set(
        Math.sin(t * 0.6 + i) * 0.12 + kick * 0.25,
        Math.sin(t * 0.5 + i * 2) * 0.45 + (1 - out) * 5,
        Math.sin(t * 0.7 + i * 3) * 0.1 + kick * (i % 2 ? 0.3 : -0.3)
      );
    });
  });

  return shapes.map((geometry, i) => (
    <mesh
      key={i}
      ref={(node) => node && (items.current[i] = node)}
      geometry={geometry}
      visible={false}
      dispose={null}
    >
      <meshStandardMaterial vertexColors roughness={0.4} toneMapped={false} />
    </mesh>
  ));
}
