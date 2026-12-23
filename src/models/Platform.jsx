import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, CanvasTexture, DoubleSide, MathUtils, Shape, Vector2 } from "three";

import { FLOOR } from "./Avatar";

const shadowTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 126);
  gradient.addColorStop(0, "rgba(29,34,53,0.5)");
  gradient.addColorStop(0.5, "rgba(29,34,53,0.2)");
  gradient.addColorStop(1, "rgba(29,34,53,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  return new CanvasTexture(canvas);
};

// Profil d'un disque aux bords arrondis, dessus à y = 0
const discProfile = (radius, thickness) => {
  const r = thickness / 2;
  const edge = Array.from({ length: 13 }, (_, i) => {
    const a = -Math.PI / 2 + (i / 12) * Math.PI;
    return new Vector2(radius - r + Math.cos(a) * r, -r + Math.sin(a) * r);
  });
  return [new Vector2(0, -thickness), ...edge, new Vector2(0, 0)];
};

const Disc = ({ radius, thickness, color, y }) => {
  const points = useMemo(() => discProfile(radius, thickness), [radius, thickness]);
  return (
    <mesh position-y={y}>
      <latheGeometry args={[points, 96]} />
      <meshStandardMaterial color={color} roughness={0.5} toneMapped={false} />
    </mesh>
  );
};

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

const waveShader = {
  vertexShader: `
    varying vec2 vPoint;
    void main() {
      vPoint = position.xy;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  // Anneau qui s'élargit en s'amincissant à chaque réception
  fragmentShader: `
    uniform float uAge;
    varying vec2 vPoint;
    void main() {
      float t = clamp(uAge / 0.75, 0.0, 1.0);
      float radius = mix(0.8, 2.7, 1.0 - pow(1.0 - t, 3.0));
      float d = length(vPoint);
      float width = mix(0.16, 0.03, t);
      float ring = smoothstep(width, 0.0, abs(d - radius));
      float trail = smoothstep(radius - 0.7, radius, d) * step(d, radius) * 0.35;
      gl_FragColor = vec4(vec3(0.75, 0.95, 1.0), (ring + trail) * (1.0 - t));
      if (gl_FragColor.a < 0.005) discard;
    }`,
};

export function Platform({ turn, body }) {
  const root = useRef();
  const shadowMesh = useRef();
  const wave = useRef();
  const waveUniforms = useMemo(() => ({ uAge: { value: 10 } }), []);
  // Même objet à chaque rendu : sinon la matière serait détruite et recréée
  const waveArgs = useMemo(() => [{ ...waveShader, uniforms: waveUniforms }], [waveUniforms]);
  const arrows = useRef();
  const arrowMaterial = useRef();
  const shadow = useMemo(shadowTexture, []);
  const shapes = useMemo(
    () => [0, 1, 2].map((i) => arrowShape((i * Math.PI * 2) / 3, (i * Math.PI * 2) / 3 + 1.6)),
    []
  );

  useFrame(({ clock }, delta) => {
    root.current.position.y = FLOOR - body.dip;
    // Plus il est haut, plus son ombre est large et pâle
    shadowMesh.current.scale.setScalar(1 + body.height * 0.5);
    shadowMesh.current.material.opacity = 1 / (1 + body.height * 3);
    waveUniforms.uAge.value = body.sinceLanding;
    wave.current.visible = body.sinceLanding < 0.75;

    arrows.current.rotation.z = -turn.value * Math.PI * 2;
    // Les flèches attirent l'œil tant que personne n'a tourné le personnage
    const opacity = turn.interacted
      ? turn.dragging ? 1 : 0.55
      : 0.75 + Math.sin(clock.elapsedTime * 3) * 0.25;
    arrowMaterial.current.opacity = MathUtils.damp(
      arrowMaterial.current.opacity, opacity, 6, delta
    );
  });

  return (
    <group ref={root} position-y={FLOOR}>
      <Disc radius={0.86} thickness={0.08} color='#ffffff' y={0} />
      <Disc radius={0.92} thickness={0.12} color='#2b77e7' y={-0.07} />
      <mesh ref={wave} rotation-x={-Math.PI / 2} position-y={-0.1} visible={false} renderOrder={1}>
        <planeGeometry args={[5.6, 5.6]} />
        <shaderMaterial
          args={waveArgs}
          blending={AdditiveBlending}
          side={DoubleSide}
          transparent
          depthWrite={false}
        />
      </mesh>
      <mesh ref={shadowMesh} rotation-x={-Math.PI / 2} position-y={0.003} renderOrder={1}>
        <planeGeometry args={[1.05, 1.05]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} />
      </mesh>
      <group rotation-x={-Math.PI / 2} position-y={0.006}>
        <mesh ref={arrows} renderOrder={2}>
          <shapeGeometry args={[shapes, 48]} />
          <meshBasicMaterial
            ref={arrowMaterial}
            color='#2b77e7'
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
