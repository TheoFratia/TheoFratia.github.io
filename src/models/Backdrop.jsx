import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BackSide, Color, Object3D, SphereGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

import { prefersReducedMotion } from "../utils/motion";

// Une ambiance par texte, dans les bleus du portfolio
const MOODS = [
  { top: "#2b77e7", horizon: "#c9e6ff" },
  { top: "#00a2f2", horizon: "#d3fbff" },
  { top: "#2f35b8", horizon: "#b3bcff" },
].map(({ top, horizon }) => ({ top: new Color(top), horizon: new Color(horizon) }));

const skyShader = {
  vertexShader: `
    varying vec3 vDirection;
    void main() {
      vDirection = normalize(position);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  // Dégradé calculé pour chaque pixel : net à toutes les tailles. Le léger
  // bruit évite les bandes visibles dans le dégradé.
  fragmentShader: `
    uniform vec3 top;
    uniform vec3 horizon;
    varying vec3 vDirection;
    void main() {
      vec3 color = mix(horizon, top, smoothstep(0.0, 0.36, vDirection.y));
      gl_FragColor = vec4(color, 1.0);
      #include <colorspace_fragment>
      float noise = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
      gl_FragColor.rgb += (noise - 0.5) / 255.0;
    }`,
};

// Un nuage = quelques boules fusionnées : [x, y, z, rayon]
const CLOUD_SHAPES = [
  [[0, 0, 0, 1], [-1.05, -0.2, 0.1, 0.72], [1.1, -0.15, 0, 0.78], [0.45, 0.55, -0.1, 0.72], [-0.5, 0.42, 0.1, 0.62], [1.85, -0.38, 0.1, 0.46], [-1.75, -0.4, 0, 0.42]],
  [[0, 0, 0, 0.85], [0.95, 0.12, 0, 0.95], [-0.9, -0.12, 0.1, 0.62], [1.9, -0.2, 0.1, 0.58], [0.4, 0.55, 0, 0.55], [-1.5, -0.32, 0, 0.36]],
  [[0, 0, 0, 0.9], [-0.95, -0.15, 0, 0.65], [0.95, -0.2, 0.1, 0.6], [0.1, 0.55, 0, 0.6]],
];

const cloudGeometry = (puffs) =>
  mergeGeometries(
    puffs.map(([x, y, z, r]) => new SphereGeometry(r, 18, 12).translate(x, y, z))
  );

// Nombre pseudo-aléatoire stable, pour un décor identique à chaque visite
const random = (seed) => {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const CLOUDS = Array.from({ length: 20 }, (_, i) => ({
  angle: (i / 20) * Math.PI * 2 + random(i) * 0.2,
  radius: 9 + random(i + 50) * 8,
  y: [0.1, 3.1, 1.5, 4.6][i % 4] + random(i + 90) * 0.7,
  scale: 0.55 + random(i + 130) * 0.6,
  shape: i % CLOUD_SHAPES.length,
  phase: random(i + 170) * Math.PI * 2,
}));

const CLOUD_COLOR = "#e6f0ff";

// Répartit les nuages dans un anneau, sans alignement visible (angle d'or)
const placeSea = (mesh, near, far, size) => {
  const dummy = new Object3D();
  for (let i = 0; i < mesh.count; i++) {
    const angle = i * 2.39996;
    const radius = near + (far - near) * Math.sqrt((i + 0.5) / mesh.count);
    const scale = size * (0.8 + random(i + 7) * 0.5);
    dummy.position.set(
      Math.cos(angle) * radius,
      -2.75 - random(i + 31) * 0.5,
      Math.sin(angle) * radius
    );
    dummy.rotation.y = random(i + 61) * Math.PI * 2;
    dummy.scale.set(scale, scale * 0.9, scale);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
};

export function Backdrop({ turn, stage }) {
  const world = useRef();
  const clouds = useRef();
  const fog = useRef();
  const drift = useRef(0);
  const reduced = useMemo(prefersReducedMotion, []);
  const geometries = useMemo(() => CLOUD_SHAPES.map(cloudGeometry), []);
  const uniforms = useMemo(
    () => ({
      top: { value: MOODS[0].top.clone() },
      horizon: { value: MOODS[0].horizon.clone() },
    }),
    []
  );

  // Même objet à chaque rendu : sinon la matière serait détruite et recréée
  const skyArgs = useMemo(() => [{ ...skyShader, uniforms }], [uniforms]);

  useFrame(({ clock }, delta) => {
    if (!reduced) {
      drift.current += delta * 0.012;
      clouds.current.children.forEach((cloud, i) => {
        cloud.position.y =
          CLOUDS[i].y + Math.sin(clock.elapsedTime * 0.4 + CLOUDS[i].phase) * 0.15;
      });
    }
    // Le décor accompagne le personnage, plus lentement, pour la profondeur
    world.current.rotation.y = drift.current + turn.value * 0.9;

    const k = 1 - Math.exp(-3 * delta);
    uniforms.top.value.lerp(MOODS[stage].top, k);
    uniforms.horizon.value.lerp(MOODS[stage].horizon, k);
    fog.current.color.copy(uniforms.horizon.value);
  });

  return (
    <>
      <fog ref={fog} attach='fog' args={["#c9e6ff", 7, 30]} />
      <mesh>
        <sphereGeometry args={[60, 48, 32]} />
        <shaderMaterial
          args={skyArgs}
          side={BackSide}
          depthWrite={false}
        />
      </mesh>
      <group ref={world}>
        <group ref={clouds}>
          {CLOUDS.map(({ angle, radius, y, scale, shape }, i) => (
            <mesh
              key={i}
              geometry={geometries[shape]}
              position={[Math.sin(angle) * radius, y, Math.cos(angle) * radius]}
              rotation-y={angle}
              scale={scale}
            >
              <meshStandardMaterial color={CLOUD_COLOR} roughness={1} toneMapped={false} />
            </mesh>
          ))}
        </group>
        {/* Mer de nuages : des amas détaillés près de la caméra, puis de
            simples boules au loin. Un seul objet à dessiner pour chaque groupe. */}
        <instancedMesh
          ref={(mesh) => mesh && placeSea(mesh, 5, 10.5, 1)}
          args={[geometries[0], undefined, 30]}
          frustumCulled={false}
        >
          <meshStandardMaterial color={CLOUD_COLOR} roughness={1} toneMapped={false} />
        </instancedMesh>
        <instancedMesh
          ref={(mesh) => mesh && placeSea(mesh, 10.5, 27, 1.7)}
          args={[undefined, undefined, 210]}
          frustumCulled={false}
        >
          <sphereGeometry args={[1, 14, 10]} />
          <meshStandardMaterial color={CLOUD_COLOR} roughness={1} toneMapped={false} />
        </instancedMesh>
      </group>
    </>
  );
}
