import { useMemo, useRef } from "react";
import { Sparkles } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, DoubleSide, MathUtils, Shape } from "three";

import { prefersReducedMotion } from "../utils/motion";

const FLOOR = -0.95;

const makeTexture = (draw) => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  draw(canvas.getContext("2d"));
  return new CanvasTexture(canvas);
};

const blob = (ctx, x, y, r, color, alpha) => {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${color},${alpha})`);
  g.addColorStop(0.5, `rgba(${color},${alpha * 0.55})`);
  g.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
};

const cloudTexture = () =>
  makeTexture((ctx) => {
    [
      [128, 150, 90], [75, 160, 62], [185, 160, 64], [105, 115, 58],
      [155, 110, 60], [50, 170, 42], [210, 172, 40],
    ].forEach(([x, y, r]) => blob(ctx, x, y, r, "255,255,255", 0.6));
  });

const shadowTexture = () =>
  makeTexture((ctx) => blob(ctx, 128, 128, 126, "35,60,120", 0.45));

// x, y, z, taille, vitesse
const CLOUDS = [
  [-5.5, -1.5, -5, 5, 0.05], [4.5, -1.8, -5, 6, 0.04],
  [-1, -2, -4, 5, 0.03], [6, 0.9, -8, 4.5, 0.07],
  [-7, 1.6, -9, 5, 0.06], [1.5, 2.6, -10, 4, 0.08],
];

// Coussin de nuages sous les pieds : angle, rayon, taille
const CUSHION = [
  [0, 0.85, 1], [0.7, 0.95, 1.1], [1.4, 0.8, 1], [2.1, 0.95, 1.15],
  [2.8, 0.85, 1], [3.5, 0.95, 1.1], [4.2, 0.8, 1.2], [4.9, 0.9, 1], [5.6, 0.95, 1.1],
];

export function Clouds() {
  const group = useRef();
  const texture = useMemo(cloudTexture, []);
  const reduced = useMemo(prefersReducedMotion, []);

  useFrame((_, delta) => {
    if (reduced) return;
    group.current.children.forEach((cloud, i) => {
      cloud.position.x += CLOUDS[i][4] * delta;
      if (cloud.position.x > 11) cloud.position.x = -11;
    });
  });

  return (
    <>
      <group ref={group}>
        {CLOUDS.map(([x, y, z, size], i) => (
          <sprite key={i} position={[x, y, z]} scale={[size * 1.6, size, 1]}>
            <spriteMaterial map={texture} transparent opacity={0.4} depthWrite={false} />
          </sprite>
        ))}
      </group>
      <Sparkles
        count={45}
        scale={[7, 3.5, 3]}
        position={[0, 0.3, -0.5]}
        size={3}
        speed={reduced ? 0 : 0.35}
        opacity={0.8}
      />
    </>
  );
}

// Arc de cercle terminé par une pointe de flèche
const arrowShape = (from, to) => {
  const [inner, outer, middle] = [0.66, 0.7, 0.68];
  const at = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
  const shape = new Shape();
  shape.absarc(0, 0, outer, from, to, false);
  shape.lineTo(...at(outer + 0.05, to));
  shape.lineTo(...at(middle, to + 0.2));
  shape.lineTo(...at(inner - 0.05, to));
  shape.lineTo(...at(inner, to));
  shape.absarc(0, 0, inner, to, from, true);
  return shape;
};

export function Platform({ turn }) {
  const arrows = useRef();
  const arrowMaterial = useRef();
  const cushion = useRef();
  const texture = useMemo(cloudTexture, []);
  const shadow = useMemo(shadowTexture, []);
  const shapes = useMemo(
    () => [0, 1, 2].map((i) => arrowShape((i * Math.PI * 2) / 3, (i * Math.PI * 2) / 3 + 1.6)),
    []
  );

  useFrame(({ clock }, delta) => {
    arrows.current.rotation.z = -turn.value * Math.PI * 2;
    cushion.current.rotation.y = -turn.value * Math.PI * 0.5;
    // Les flèches attirent l'œil tant que personne n'a tourné le personnage
    const opacity = turn.interacted
      ? turn.dragging ? 0.95 : 0.45
      : 0.7 + Math.sin(clock.elapsedTime * 3) * 0.25;
    arrowMaterial.current.opacity = MathUtils.damp(
      arrowMaterial.current.opacity, opacity, 6, delta
    );
  });

  return (
    <group position={[0, FLOOR, 0]}>
      <group ref={cushion}>
        {CUSHION.map(([angle, radius, size], i) => (
          <sprite
            key={i}
            position={[Math.cos(angle) * radius, -0.2, Math.sin(angle) * radius * 0.6 - 0.25]}
            scale={[size * 1.3, size * 0.6, 1]}
            renderOrder={1}
          >
            <spriteMaterial map={texture} transparent opacity={0.9} depthWrite={false} />
          </sprite>
        ))}
      </group>
      <mesh rotation-x={-Math.PI / 2} renderOrder={2}>
        <planeGeometry args={[1.1, 1.1]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} />
      </mesh>
      <group rotation-x={-Math.PI / 2} position-y={0.005}>
        <mesh ref={arrows} renderOrder={3}>
          <shapeGeometry args={[shapes, 32]} />
          <meshBasicMaterial
            ref={arrowMaterial}
            color="#2b77e7"
            transparent
            opacity={0}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}
