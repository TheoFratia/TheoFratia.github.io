import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D, Shape, Vector3 } from "three";

const COUNT = 5;
const RADIUS = 0.27;
const dummy = new Object3D();
const position = new Vector3();

const starShape = () => {
  const shape = new Shape();
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? 0.026 : 0.052;
    shape[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
  }
  shape.closePath();
  return shape;
};

const extrusion = {
  depth: 0.008,
  bevelEnabled: true,
  bevelThickness: 0.006,
  bevelSize: 0.006,
  bevelSegments: 2,
};

/** Étoiles qui tournent autour de la tête tant que dure le tournis. */
export function DizzyStars({ balance, head }) {
  const stars = useRef();
  const args = useMemo(() => [[starShape()], extrusion], []);

  useFrame(({ clock }) => {
    const mesh = stars.current;
    const { dizzy, pose } = balance;
    mesh.visible = dizzy > 0.01;
    if (!mesh.visible) return;
    const t = clock.elapsedTime;
    head.getWorldPosition(position);
    mesh.parent.worldToLocal(position);
    mesh.position.copy(position);
    mesh.position.y += 0.23;
    // La couronne d'étoiles penche avec la tête
    mesh.rotation.set(0.24 + pose.headX * 0.6, 0, pose.headZ * 0.9);

    for (let i = 0; i < COUNT; i++) {
      const a = t * 3.6 + (i * Math.PI * 2) / COUNT;
      dummy.position.set(
        Math.cos(a) * RADIUS,
        Math.sin(t * 6 + i * 2.1) * 0.014,
        Math.sin(a) * RADIUS
      );
      dummy.rotation.set(0, t * 4 + i, Math.sin(t * 5 + i) * 0.3);
      // Elles surgissent l'une après l'autre
      dummy.scale.setScalar(Math.min(Math.max(dizzy * 2.4 - i * 0.28, 0), 1));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={stars} args={[undefined, undefined, COUNT]} visible={false} frustumCulled={false}>
      <extrudeGeometry args={args} />
      <meshStandardMaterial color='#ffc933' emissive='#ff9d00' emissiveIntensity={0.35} roughness={0.35} />
    </instancedMesh>
  );
}
