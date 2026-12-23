import { MathUtils, Quaternion, Vector3 } from "three";

const parentRotation = new Quaternion();
const turn = new Quaternion();
const a = new Vector3();
const b = new Vector3();
const c = new Vector3();
const ab = new Vector3();
const ac = new Vector3();
const bc = new Vector3();
const at = new Vector3();
const axis = new Vector3();
const swing = new Vector3();

/** Tourne un os autour d'un axe du monde, quel que soit le repère de l'os. */
export const rotateBone = (bone, worldAxis, angle) => {
  if (Math.abs(angle) < 1e-4) return;
  bone.parent.getWorldQuaternion(parentRotation).invert();
  axis.copy(worldAxis).applyQuaternion(parentRotation);
  bone.quaternion.premultiply(turn.setFromAxisAngle(axis, angle));
  bone.updateWorldMatrix(false, true);
};

const angleBetween = (u, v) => Math.acos(MathUtils.clamp(u.dot(v), -1, 1));
const cosineRule = (opposite, side1, side2) =>
  Math.acos(
    MathUtils.clamp(
      (side1 ** 2 + side2 ** 2 - opposite ** 2) / (2 * side1 * side2), -1, 1
    )
  );

/**
 * Cinématique inverse à deux os : plie la hanche et le genou pour amener le
 * pied sur la cible. `forward` indique de quel côté le genou doit plier.
 */
export const solveLeg = ({ thigh, shin, foot }, target, forward) => {
  a.setFromMatrixPosition(thigh.matrixWorld);
  b.setFromMatrixPosition(shin.matrixWorld);
  c.setFromMatrixPosition(foot.matrixWorld);
  const upper = ab.subVectors(b, a).length();
  const lower = bc.subVectors(c, b).length();
  at.subVectors(target, a);
  const reach = MathUtils.clamp(at.length(), 0.12, upper + lower - 0.004);

  ac.subVectors(c, a).normalize();
  ab.normalize();
  bc.normalize();
  at.normalize();
  const hipNow = angleBetween(ac, ab);
  const kneeNow = angleBetween(ab.clone().negate(), bc);
  const hipGoal = cosineRule(lower, upper, reach);
  const kneeGoal = cosineRule(reach, upper, lower);

  swing.crossVectors(ac, forward).normalize();
  const toTarget = c.crossVectors(ac, at);
  const swingAngle = angleBetween(ac, at);
  const bend = b.copy(swing);
  const direction = toTarget.lengthSq() > 1e-8 ? toTarget.normalize().clone() : null;

  rotateBone(thigh, bend, hipGoal - hipNow);
  rotateBone(shin, bend, kneeGoal - kneeNow);
  if (direction) rotateBone(thigh, direction, swingAngle);
};
