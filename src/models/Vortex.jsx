import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BufferGeometry, Float32BufferAttribute, MathUtils } from "three";

import { FLOOR } from "./Avatar";

const COUNT = 420;

const shader = {
  vertexShader: `
    attribute vec3 seed;
    uniform float uTime, uScale, uAmount;
    varying float vAlpha;
    varying float vTint;
    void main() {
      float life = fract(uTime * (0.16 + seed.x * 0.14) + seed.y);
      float angle = seed.z * 6.2831 + uTime * 0.6 + life * 4.0;
      float radius = mix(0.86, 0.3 + seed.x * 0.35, life);
      vec4 view = modelViewMatrix * vec4(cos(angle) * radius, life * 1.7, sin(angle) * radius, 1.0);
      gl_Position = projectionMatrix * view;
      gl_PointSize = uScale * 0.013 * (0.5 + seed.y * 0.8) / -view.z;
      vAlpha = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.5, 1.0, life)) * uAmount;
      vTint = seed.x;
    }`,
  fragmentShader: `
    varying float vAlpha;
    varying float vTint;
    void main() {
      float alpha = vAlpha * (1.0 - smoothstep(0.3, 0.5, length(gl_PointCoord - 0.5)));
      if (alpha < 0.01) discard;
      gl_FragColor = vec4(vTint < 0.55 ? vec3(1.0) : vec3(0.0, 0.42, 0.95), alpha);
      #include <colorspace_fragment>
    }`,
};

/**
 * Particules qui montent du socle pendant le téléchargement du personnage :
 * elles servent d'indicateur de chargement, puis se fondent dans sa formation.
 */
export function Vortex({ loading }) {
  const points = useRef();
  const geometry = useMemo(() => {
    const seeds = Array.from({ length: COUNT * 3 }, Math.random);
    return new BufferGeometry()
      .setAttribute("position", new Float32BufferAttribute(new Float32Array(COUNT * 3), 3))
      .setAttribute("seed", new Float32BufferAttribute(seeds, 3));
  }, []);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uScale: { value: 1 }, uAmount: { value: 0 } }),
    []
  );

  // Même objet à chaque rendu : sinon la matière serait détruite et recréée
  const args = useMemo(() => [{ ...shader, uniforms }], [uniforms]);

  useFrame(({ clock, size, viewport }, delta) => {
    uniforms.uTime.value = clock.elapsedTime;
    uniforms.uScale.value = size.height * viewport.dpr;
    uniforms.uAmount.value = MathUtils.damp(
      uniforms.uAmount.value, loading ? 1 : 0, loading ? 4 : 2.5, delta
    );
    points.current.visible = loading || uniforms.uAmount.value > 0.01;
  });

  return (
    <points ref={points} geometry={geometry} position-y={FLOOR} frustumCulled={false} renderOrder={3}>
      <shaderMaterial args={args} transparent depthWrite={false} />
    </points>
  );
}
