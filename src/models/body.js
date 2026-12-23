/**
 * Physique du personnage : élan, saut balistique, réception amortie par les
 * jambes. Aucune dépendance à three.js, pour pouvoir la tester seule.
 */
const GRAVITY = 7.5; // m/s², un peu flottant : on a le temps de voir la figure
const WINDUP = 0.17; // secondes d'élan avant de quitter le sol
const STEP = 1 / 240; // pas fixe : même saut à 30, 60 ou 120 images/s

const KINDS = {
  drop: { speed: 0, crouch: 0 }, // arrivée : simple chute
  spin: { speed: 2.35, crouch: 0.17 },
  flip: { speed: 3, crouch: 0.24 },
};

export const createBody = () => {
  const body = {
    height: 0, // des pieds au-dessus du socle, en mètres
    speed: 0,
    airborne: false,
    kind: null,
    airTime: 0,
    duration: 0,
    windup: null, // { kind, time }
    crouch: 0, // flexion des jambes, en mètres
    crouchSpeed: 0,
    dip: 0, // enfoncement du socle
    dipSpeed: 0,
    landings: 0,
    sinceLanding: Infinity,
    onTakeOff: null,
    onLand: null,
  };
  let queued = null;
  let jumps = 0;
  let remainder = 0;

  const takeOff = (kind, height = body.height) => {
    jumps += 1;
    body.windup = null;
    body.height = height;
    body.speed = KINDS[kind].speed;
    body.airborne = true;
    body.kind = kind;
    body.airTime = 0;
    body.duration =
      (body.speed + Math.sqrt(body.speed ** 2 + 2 * GRAVITY * height)) / GRAVITY;
    body.crouchSpeed = -1.2; // les jambes se détendent
    body.onTakeOff?.(kind);
  };

  const land = () => {
    const impact = -body.speed;
    const { kind } = body;
    jumps = 0;
    Object.assign(body, { height: 0, speed: 0, airborne: false, kind: null });
    body.crouchSpeed += impact * 0.95;
    body.dipSpeed += impact * 0.55;
    body.landings += 1;
    body.sinceLanding = 0;
    body.onLand?.(kind);
    if (queued) {
      body.windup = { kind: queued, time: 0 };
      queued = null;
    }
  };

  const advance = (dt) => {
    if (body.windup && (body.windup.time += dt) >= WINDUP)
      takeOff(body.windup.kind, 0);

    if (body.airborne) {
      body.airTime += dt;
      body.speed -= GRAVITY * dt;
      body.height += body.speed * dt;
      if (body.height <= 0 && body.speed < 0) land();
    }

    // Deux ressorts : les jambes, puis le socle, plus raide
    const goal = body.windup ? KINDS[body.windup.kind].crouch : 0;
    body.crouchSpeed += ((goal - body.crouch) * 230 - body.crouchSpeed * 17) * dt;
    body.crouch += body.crouchSpeed * dt;
    body.dipSpeed += (-body.dip * 320 - body.dipSpeed * 13) * dt;
    body.dip += body.dipSpeed * dt;
    body.sinceLanding += dt;
  };

  /** Demande un saut. En l'air, un seul rebond ; ensuite on attend le sol. */
  body.jump = (kind) => {
    if (body.windup) return;
    if (!body.airborne) body.windup = { kind, time: 0 };
    else if (jumps < 2 && kind === "spin" && body.kind === "spin") takeOff(kind);
    else queued = kind;
  };

  body.drop = (height) => {
    if (!body.airborne) takeOff("drop", height);
  };

  body.update = (delta) => {
    // Après un gros ralentissement, on reprend le mouvement où il en était
    remainder += Math.min(delta, 0.05);
    while (remainder >= STEP) {
      advance(STEP);
      remainder -= STEP;
    }
  };

  return body;
};
