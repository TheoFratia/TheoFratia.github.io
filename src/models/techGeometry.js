import {
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  Euler,
  Float32BufferAttribute,
  Matrix4,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const BLUE = "#2b77e7";
const CYAN = "#00c6ff";
const NAVY = "#1D2235";
const VIOLET = "#8b7bff";
const WHITE = "#ffffff";
const UP = new Vector3(0, 1, 0);

/** Place une forme et peint ses sommets, pour pouvoir tout fusionner. */
const part = (shape, color, { at = [0, 0, 0], tilt = 0, turn, size = [1, 1, 1] } = {}) => {
  const rotation = turn ?? new Quaternion().setFromEuler(new Euler(0, 0, tilt));
  const geometry = shape.index ? shape.toNonIndexed() : shape;
  geometry.deleteAttribute("uv");
  geometry.clearGroups();
  geometry.applyMatrix4(
    new Matrix4().compose(new Vector3(...at), rotation, new Vector3(...size))
  );
  const { r, g, b } = new Color(color);
  const count = geometry.attributes.position.count;
  const colors = Array.from({ length: count }, () => [r, g, b]).flat();
  return geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
};

const block = (size, color, at, radius = 0.04) =>
  part(new RoundedBoxGeometry(...size, 3, radius), color, { at });
const ball = (radius, color, at, size) =>
  part(new SphereGeometry(radius, 20, 14), color, { at, size });

// Trait arrondi entre deux points
const stroke = (from, to, color, radius = 0.055) => {
  const a = new Vector3(...from, 0);
  const direction = new Vector3(...to, 0).sub(a);
  const length = direction.length();
  const middle = a.addScaledVector(direction, 0.5);
  return part(new CapsuleGeometry(radius, length, 6, 14), color, {
    at: middle.toArray(),
    turn: new Quaternion().setFromUnitVectors(UP, direction.normalize()),
  });
};

const phone = () => [
  block([0.56, 1.1, 0.09], NAVY, [0, 0, 0], 0.044),
  block([0.49, 1.02, 0.02], "#e8f4ff", [0, 0, 0.042], 0.009),
  block([0.41, 0.24, 0.03], BLUE, [0, 0.33, 0.055], 0.014),
  ...[CYAN, BLUE, VIOLET, VIOLET, CYAN, BLUE].map((color, i) =>
    block([0.11, 0.11, 0.03], color, [-0.15 + (i % 3) * 0.15, 0.1 - Math.floor(i / 3) * 0.16, 0.055], 0.014)
  ),
  block([0.2, 0.035, 0.03], NAVY, [0, -0.42, 0.05], 0.014),
];

const code = () => [
  stroke([-0.3, 0.26], [-0.58, 0], WHITE),
  stroke([-0.58, 0], [-0.3, -0.26], WHITE),
  stroke([0.1, 0.34], [-0.1, -0.34], CYAN),
  stroke([0.3, 0.26], [0.58, 0], WHITE),
  stroke([0.58, 0], [0.3, -0.26], WHITE),
];

const chip = () => [
  block([0.66, 0.66, 0.14], BLUE),
  block([0.32, 0.32, 0.06], CYAN, [0, 0, 0.07], 0.025),
  ...[0, 1, 2, 3].flatMap((side) =>
    [-0.19, 0, 0.19].map((offset) =>
      block([0.07, 0.16, 0.05], WHITE, [offset, 0.38, 0], 0.02).rotateZ((side * Math.PI) / 2)
    )
  ),
];

const gamepad = () => [
  block([0.84, 0.42, 0.18], WHITE, [0, 0, 0], 0.085),
  ...[-1, 1].map((side) =>
    part(new SphereGeometry(0.14, 24, 18), WHITE, {
      at: [side * 0.34, -0.16, 0],
      tilt: side * 0.35,
      size: [1, 1.5, 0.75],
    })
  ),
  block([0.18, 0.06, 0.05], BLUE, [-0.23, 0.04, 0.095], 0.02),
  block([0.06, 0.18, 0.05], BLUE, [-0.23, 0.04, 0.095], 0.02),
  ...[[0.2, 0.1], [0.3, 0.02], [0.2, -0.06], [0.1, 0.02]].map(([x, y], i) =>
    ball(0.038, i % 2 ? CYAN : VIOLET, [x, y, 0.095])
  ),
];

const wifi = () =>
  [
    ball(0.085, CYAN, [0, 0, 0]),
    ...[0.26, 0.45, 0.64].flatMap((radius) =>
      [
        part(new TorusGeometry(radius, 0.052, 12, 32, Math.PI / 2), WHITE),
        ball(0.052, WHITE, [radius, 0, 0]),
        ball(0.052, WHITE, [0, radius, 0]),
      ].map((geometry) => geometry.rotateZ(Math.PI / 4))
    ),
  ].map((geometry) => geometry.translate(0, -0.22, 0));

const database = () =>
  [CYAN, WHITE, BLUE].map((color, i) =>
    part(new CylinderGeometry(0.34, 0.34, 0.2, 40), color, { at: [0, 0.26 - i * 0.26, 0] })
  );

/** Un seul objet à dessiner par forme, au lieu d'une cinquantaine au total. */
export const createTechGeometries = () =>
  [phone, code, gamepad, wifi, chip, database].map((build) => mergeGeometries(build()));
