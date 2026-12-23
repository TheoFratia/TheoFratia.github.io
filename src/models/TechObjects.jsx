import { useMemo, useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, MathUtils, Quaternion, Vector3 } from "three";

import { prefersReducedMotion } from "../utils/motion";

const BLUE = "#2b77e7";
const CYAN = "#00c6ff";
const NAVY = "#1D2235";

const Clay = ({ color }) => (
  <meshStandardMaterial color={color} roughness={0.4} toneMapped={false} />
);

const Block = ({ size, color, radius = 0.04, ...props }) => (
  <RoundedBox args={size} radius={radius} smoothness={4} {...props}>
    <Clay color={color} />
  </RoundedBox>
);

const UP = new Vector3(0, 1, 0);

// Trait arrondi entre deux points
const Stroke = ({ from, to, color, r = 0.055 }) => {
  const { position, quaternion, length } = useMemo(() => {
    const a = new Vector3(...from, 0);
    const b = new Vector3(...to, 0);
    const direction = b.clone().sub(a);
    return {
      position: a.clone().add(b).multiplyScalar(0.5),
      length: direction.length(),
      quaternion: new Quaternion().setFromUnitVectors(UP, direction.normalize()),
    };
  }, [from, to]);
  return (
    <mesh position={position} quaternion={quaternion}>
      <capsuleGeometry args={[r, length, 8, 20]} />
      <Clay color={color} />
    </mesh>
  );
};

const Phone = () => (
  <group>
    <Block size={[0.56, 1.1, 0.09]} radius={0.044} color={NAVY} />
    <Block size={[0.49, 1.02, 0.02]} radius={0.009} color='#e8f4ff' position-z={0.042} />
    <Block size={[0.41, 0.24, 0.03]} radius={0.014} color={BLUE} position={[0, 0.33, 0.055]} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Block
        key={i}
        size={[0.11, 0.11, 0.03]}
        radius={0.014}
        color={[CYAN, BLUE, "#8b7bff", "#8b7bff", CYAN, BLUE][i]}
        position={[-0.15 + (i % 3) * 0.15, 0.1 - Math.floor(i / 3) * 0.16, 0.055]}
      />
    ))}
    <Block size={[0.2, 0.035, 0.03]} radius={0.014} color={NAVY} position={[0, -0.42, 0.05]} />
  </group>
);

const Code = () => (
  <group>
    <Stroke from={[-0.3, 0.26]} to={[-0.58, 0]} color='#ffffff' />
    <Stroke from={[-0.58, 0]} to={[-0.3, -0.26]} color='#ffffff' />
    <Stroke from={[0.1, 0.34]} to={[-0.1, -0.34]} color={CYAN} />
    <Stroke from={[0.3, 0.26]} to={[0.58, 0]} color='#ffffff' />
    <Stroke from={[0.58, 0]} to={[0.3, -0.26]} color='#ffffff' />
  </group>
);

const Chip = () => (
  <group>
    <Block size={[0.66, 0.66, 0.14]} color={BLUE} />
    <Block size={[0.32, 0.32, 0.06]} radius={0.025} color={CYAN} position-z={0.07} />
    {[0, 1, 2, 3].flatMap((side) =>
      [-0.19, 0, 0.19].map((offset) => (
        <group key={`${side}${offset}`} rotation-z={(side * Math.PI) / 2}>
          <Block size={[0.07, 0.16, 0.05]} radius={0.02} color='#ffffff' position={[offset, 0.38, 0]} />
        </group>
      ))
    )}
  </group>
);

const Gamepad = () => (
  <group>
    <Block size={[0.84, 0.42, 0.18]} radius={0.085} color='#ffffff' />
    {[-1, 1].map((side) => (
      <mesh key={side} position={[side * 0.34, -0.16, 0]} rotation-z={side * 0.35} scale={[1, 1.5, 0.75]}>
        <sphereGeometry args={[0.14, 32, 24]} />
        <Clay color='#ffffff' />
      </mesh>
    ))}
    <Block size={[0.18, 0.06, 0.05]} radius={0.02} color={BLUE} position={[-0.23, 0.04, 0.095]} />
    <Block size={[0.06, 0.18, 0.05]} radius={0.02} color={BLUE} position={[-0.23, 0.04, 0.095]} />
    {[[0.2, 0.1], [0.3, 0.02], [0.2, -0.06], [0.1, 0.02]].map(([x, y], i) => (
      <mesh key={i} position={[x, y, 0.095]}>
        <sphereGeometry args={[0.038, 20, 16]} />
        <Clay color={i % 2 ? CYAN : "#8b7bff"} />
      </mesh>
    ))}
  </group>
);

const Wifi = () => (
  <group position-y={-0.22}>
    <mesh>
      <sphereGeometry args={[0.085, 24, 18]} />
      <Clay color={CYAN} />
    </mesh>
    {[0.26, 0.45, 0.64].map((radius) => (
      <group key={radius} rotation-z={Math.PI / 4}>
        <mesh>
          <torusGeometry args={[radius, 0.052, 16, 40, Math.PI / 2]} />
          <Clay color='#ffffff' />
        </mesh>
        {[[radius, 0], [0, radius]].map(([x, y]) => (
          <mesh key={x} position={[x, y, 0]}>
            <sphereGeometry args={[0.052, 16, 12]} />
            <Clay color='#ffffff' />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);

const Database = () => (
  <group>
    {[0.26, 0, -0.26].map((y, i) => (
      <mesh key={y} position-y={y}>
        <cylinderGeometry args={[0.34, 0.34, 0.2, 48]} />
        <Clay color={[CYAN, "#ffffff", BLUE][i]} />
      </mesh>
    ))}
  </group>
);

const OBJECTS = [Phone, Code, Gamepad, Wifi, Chip, Database];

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

/** Objets du développeur mobile, qui tournent autour du personnage avec lui. */
export function TechObjects({ turn }) {
  const items = useRef([]);
  const reduced = useMemo(prefersReducedMotion, []);
  const wide = useThree(({ size }) => size.width > size.height);
  const path = wide ? WIDE_LOOP : TALL_LOOP;

  useFrame(({ clock }) => {
    const t = reduced ? 0 : clock.elapsedTime;
    items.current.forEach((item, i) => {
      // 6 objets, 3 textes : chaque tour avance de deux étapes
      const progress = MathUtils.euclideanModulo(
        i / OBJECTS.length + turn.value / 3, 1
      );
      path.getPoint(progress, item.position);
      item.position.y += Math.sin(t * 0.9 + i * 1.7) * 0.07;
      item.rotation.set(
        Math.sin(t * 0.6 + i) * 0.12,
        Math.sin(t * 0.5 + i * 2) * 0.45,
        Math.sin(t * 0.7 + i * 3) * 0.1
      );
    });
  });

  return OBJECTS.map((Item, i) => (
    <group
      key={i}
      ref={(node) => node && (items.current[i] = node)}
      scale={wide ? 0.85 : 0.55}
    >
      <Item />
    </group>
  ));
}
