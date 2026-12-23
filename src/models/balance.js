/**
 * Équilibre du personnage : plus il tourne, plus il chancelle ; une fois
 * arrêté, il a le tournis, puis s'ébroue et reprend ses esprits.
 * Aucune dépendance à three.js, pour pouvoir le tester seul.
 */
const RECOVERY = 2.3; // secondes de tournis après un tour complet
const FULL_SPEED = 0.9; // tours par seconde à partir desquels il perd pied

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);
const mix = (a, b, t) => a + (b - a) * t;
const ramp = (n, from, to) => {
  const t = clamp((n - from) / (to - from), 0, 1);
  return t * t * (3 - 2 * t);
};
const approach = (from, to, rate, dt) => mix(to, from, Math.exp(-rate * dt));

/** Angles (radians) et décalages (mètres) à ajouter à la pose. */
const restingPose = () => ({
  tiltX: 0, tiltZ: 0, // le corps entier, autour des pieds
  hipX: 0, hipZ: 0, drop: 0, // le bassin, pieds au sol
  spineX: 0, spineZ: 0, twist: 0,
  headX: 0, headY: 0, headZ: 0,
  eyeX: 0, eyeY: 0,
  mouth: 0,
  arms: [{ spread: 0, swing: 0, elbow: 0 }, { spread: 0, swing: 0, elbow: 0 }],
  feet: [{ out: 0, lift: 0 }, { out: 0, lift: 0 }],
});

export const createBalance = () => {
  let phase = 0;
  let twistSpeed = 0;

  const balance = {
    charge: 0, // tournis accumulé : 1 après un tour
    loss: 0, // perte d'équilibre pendant la rotation, de 0 à 1
    dizzy: 0, // tournis visible une fois arrêté, de 0 à 1
    active: false,
    pose: restingPose(),

    /** `speed` en tours par seconde ; `grounded` vaut faux pendant un salto. */
    update: (delta, speed, grounded = true) => {
      const dt = Math.min(delta, 0.1);
      const pace = Math.abs(speed);
      balance.charge = clamp(
        balance.charge + (pace > 0.3 ? pace * dt : -dt / RECOVERY), 0, 1
      );

      const footing = grounded ? 1 : 0;
      const wobble = clamp((pace - 0.15) / FULL_SPEED, 0, 1) * footing;
      balance.loss = approach(balance.loss, wobble, wobble > balance.loss ? 12 : 5, dt);
      const daze = ramp(balance.charge, 0.04, 0.5) * (1 - balance.loss) * footing;
      balance.dizzy = approach(balance.dizzy, daze, 9, dt);
      balance.active = balance.loss > 0.002 || balance.dizzy > 0.002;

      const { loss, dizzy, charge, pose } = balance;
      phase += mix(4.4, 12, loss) * dt;

      // Le buste suit les pieds avec retard, et continue quand ils s'arrêtent
      const drag = clamp(speed * 0.5, -0.6, 0.6) * footing;
      const steps = Math.ceil(dt / 0.01);
      for (let i = 0; i < steps; i++) {
        twistSpeed += ((drag - pose.twist) * 95 - twistSpeed * 7) * (dt / steps);
        pose.twist += twistSpeed * (dt / steps);
      }

      const sway = Math.sin(phase);
      const nod = Math.cos(phase);
      // La tête, plus lourde, tourne en rond un temps après les hanches
      const lateSway = Math.sin(phase - 0.9);
      const lateNod = Math.cos(phase - 0.9);
      // Juste avant de se reprendre, il secoue la tête
      const shake = ramp(charge, 0.02, 0.1) * (1 - ramp(charge, 0.22, 0.32)) * dizzy;

      pose.tiltX = loss * 0.1 * Math.cos(phase * 0.55);
      pose.tiltZ = loss * 0.2 * Math.sin(phase * 0.55);
      pose.hipX = dizzy * 0.1 * sway;
      pose.hipZ = dizzy * 0.05 * nod;
      pose.drop = dizzy * 0.05 + loss * 0.04;
      pose.spineX = dizzy * (0.12 + 0.13 * nod) - loss * 0.12;
      pose.spineZ = dizzy * 0.2 * sway - loss * 0.16 * Math.sin(phase * 0.55);
      pose.headX = dizzy * (0.1 + 0.2 * lateNod) - loss * 0.12;
      pose.headZ = -dizzy * 0.3 * lateSway;
      pose.headY = shake * 0.55 * Math.sin(phase * 6);
      pose.eyeX = dizzy * 0.24 * Math.cos(phase * 2.2);
      pose.eyeY = dizzy * 0.3 * Math.sin(phase * 2.2);
      pose.mouth = loss * 0.75 + dizzy * (0.28 + 0.14 * sway);

      for (const [i, sign] of [1, -1].entries()) {
        const beat = Math.sin(phase + (i ? Math.PI : 0));
        // Les bras moulinent, puis cherchent l'équilibre
        const mill = phase + i * 2.4;
        pose.arms[i].spread =
          loss * (0.75 + 0.35 * Math.sin(mill)) + dizzy * (0.42 + 0.22 * sway * sign);
        pose.arms[i].swing = loss * 0.8 * Math.cos(mill) - dizzy * (0.2 + 0.15 * beat);
        pose.arms[i].elbow = loss * 0.25 + dizzy * 0.35;
        // Un pied se lève pendant que le poids passe sur l'autre
        const step = Math.max(0, -beat);
        pose.feet[i].lift = loss * 0.26 * step + dizzy * 0.075 * step ** 2;
        pose.feet[i].out = loss * 0.16 * step + dizzy * 0.06;
      }
    },
  };
  return balance;
};
