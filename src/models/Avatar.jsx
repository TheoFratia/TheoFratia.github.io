import { useEffect, useMemo, useRef } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  AnimationMixer,
  Box3,
  Euler,
  LoopOnce,
  MathUtils,
  Quaternion,
  Raycaster,
  Vector2,
  Vector3,
} from "three";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

import avatarUrl from "../assets/3d/avatar-anime.glb";
import { prefersReducedMotion } from "../utils/motion";
import { prepareRender } from "../utils/prepareRender";
import { createBalance } from "./balance";
import { DizzyStars } from "./DizzyStars";
import {
  createReveal,
  particleMaterial,
  revealMaterial,
  skinnedPoints,
} from "./materialize";
import { rotateBone, solveLeg } from "./rig";

export const FLOOR = -0.95;
const HOVER = 0.2; // il se forme en l'air, puis tombe sur le socle
const HIPS = 0.98; // centre de rotation du salto
const TURN = Math.PI * 2;
const OVERSHOOT = 0.07; // part de tour en trop : il ne s'arrête pas net
const { clamp, damp, lerp, smoothstep } = MathUtils;

// Geste joué une fois à l'arrivée sur chaque texte : [animation, début, fin]
const GESTURES = {
  Waving: [0.55, 3.4],
  Talking: [0.7, 8.4],
  Yelling: [0.35, 6.9],
};
const STAGE_GESTURES = ["Waving", "Talking", "Yelling"];
const TALKS = ["Talking", "Yelling"];

// Quelques meshes suffisent aux particules : le reste est caché dessous
const PARTICLE_MESHES = /Head|Hair|Body|Outfit/;

const withMeshopt = (loader) => loader.setMeshoptDecoder(MeshoptDecoder);
export const preloadAvatar = () =>
  useLoader.preload(GLTFLoader, avatarUrl, withMeshopt);

// La formation en particules se joue en entier à la première visite, puis en
// accéléré quand on revient sur l'accueil
let alreadyArrived = false;

const X = new Vector3();
const Y = new Vector3();
const Z = new Vector3();
const world = new Quaternion();
const yaw = new Quaternion();
const tilt = new Euler();
const UP = new Vector3(0, 1, 0);
const point = new Vector3();
const raycaster = new Raycaster();
const pointer = new Vector2();
const hitBox = new Box3();

/** Mélange des animations capturées : une seule domine, les autres s'effacent. */
const createActor = (scene, animations) => {
  const mixer = new AnimationMixer(scene);
  const actions = Object.fromEntries(
    animations.map((clip) => {
      const action = mixer.clipAction(clip);
      if (GESTURES[clip.name]) {
        action.setLoop(LoopOnce, 1);
        action.clampWhenFinished = true;
      }
      action.play().setEffectiveWeight(clip.name === "Neutral" ? 1 : 0);
      return [clip.name, action];
    })
  );
  const actor = { mixer, actions, current: "Neutral", since: 0 };

  actor.play = (name) => {
    if (actor.current === name) return;
    actor.current = name;
    actor.since = 0;
    if (name === "Neutral") return;
    actions[name].reset().play();
    actions[name].time = GESTURES[name]?.[0] ?? 0;
  };

  actor.update = (delta, speed) => {
    actor.since += delta;
    const end = GESTURES[actor.current]?.[1];
    if (end && actions[actor.current].time > end) actor.play("Neutral");
    // Fondu continu : même interrompu, l'enchaînement ne saute jamais
    const k = 1 - Math.exp(-speed * delta);
    for (const [name, action] of Object.entries(actions))
      action.setEffectiveWeight(
        lerp(action.weight, name === actor.current ? 1 : 0, k)
      );
    mixer.update(delta);
  };
  return actor;
};

/** Os, matières et particules du personnage, préparés une seule fois. */
const createRig = (scene, animations) => {
  const bone = (name) => scene.getObjectByName(name);
  const side = (name) => ({
    sign: name === "Left" ? 1 : -1,
    thigh: bone(`${name}UpLeg`),
    shin: bone(`${name}Leg`),
    foot: bone(`${name}Foot`),
    arm: bone(`${name}Arm`),
    forearm: bone(`${name}ForeArm`),
    eye: bone(`${name}Eye`),
    goal: new Vector3(),
    footRotation: new Quaternion(),
  });
  const reveal = createReveal();
  const material = particleMaterial(reveal);
  const meshes = [];
  scene.traverse((o) => o.isSkinnedMesh && meshes.push(o));
  for (const mesh of meshes) {
    mesh.frustumCulled = false;
    revealMaterial(mesh.material, reveal);
  }
  const particles = meshes
    .filter((mesh) => PARTICLE_MESHES.test(mesh.name))
    .map((mesh) => {
      const points = skinnedPoints(mesh, material);
      mesh.parent.add(points);
      return points;
    });

  const hips = bone("Hips");
  const [spine, chest, neck, head] = ["Spine", "Spine2", "Neck", "Head"].map(bone);
  const sides = [side("Left"), side("Right")];
  // three.js ne réécrit un os que si l'animation l'a fait bouger : sans cette
  // copie, les rotations ajoutées s'accumuleraient sur les os immobiles
  const captured = [
    spine, chest, neck, head,
    ...sides.flatMap(({ thigh, shin, foot, arm, forearm, eye }) => [thigh, shin, foot, arm, forearm, eye]),
  ].map((node) => ({ node, rotation: node.quaternion.clone() }));
  const hipsPosition = hips.position.clone();

  return {
    reveal, particles, hips, spine, chest, neck, head, sides,
    faces: meshes.filter((mesh) => mesh.morphTargetDictionary),
    actor: createActor(scene, animations),
    restore: () => {
      hips.position.copy(hipsPosition);
      captured.forEach(({ node, rotation }) => node.quaternion.copy(rotation));
    },
    capture: () => {
      hipsPosition.copy(hips.position);
      captured.forEach(({ node, rotation }) => rotation.copy(node.quaternion));
    },
  };
};

// Le modèle reste en mémoire d'une visite de l'accueil à l'autre
const rigs = new WeakMap();
const getRig = (scene, animations) => {
  if (!rigs.has(scene)) rigs.set(scene, createRig(scene, animations));
  return rigs.get(scene);
};

export function Avatar({ turn, body, step, stage, onShown, onReady, onTrick }) {
  const root = useRef();
  const pivot = useRef();
  const { scene, animations } = useLoader(GLTFLoader, avatarUrl, withMeshopt);
  const { camera, gl, scene: world3d } = useThree();
  const reduced = useMemo(prefersReducedMotion, []);
  const stageRef = useRef(stage);
  stageRef.current = stage;

  const rig = getRig(scene, animations);
  const balance = useMemo(createBalance, []);

  const state = useRef({
    clock: 0,
    compiled: false,
    ready: false,
    greeted: null,
    glance: 0, // secondes pendant lesquelles il regarde le texte
    idle: 0,
    pointerAge: Infinity,
    look: { yaw: 0, pitch: 0 },
    pose: { swing: 0, spread: 0, elbow: 0, lean: 0, tuck: 0, smile: 0.2, mouth: 0 },
  }).current;

  // Le curseur est suivi sur toute la page, y compris au-dessus du texte
  useEffect(() => {
    const onMove = (e) => {
      const { left, top, width, height } = gl.domElement.getBoundingClientRect();
      pointer.set(
        ((e.clientX - left) / width) * 2 - 1,
        1 - ((e.clientY - top) / height) * 2
      );
      state.pointerAge = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [gl]);

  // Invisible tant que la carte graphique n'a pas préparé ses matières
  useEffect(() => {
    let mounted = true;
    prepareRender(gl, root.current, camera, world3d).then(() => {
      state.compiled = mounted;
    });
    return () => {
      mounted = false;
    };
  }, [gl, camera, world3d, rig]);

  useEffect(() => {
    const { reveal, particles, actor } = rig;
    reveal.assemble.value = reveal.solid.value = 0;
    particles.forEach((p) => (p.visible = true));
    if (!reduced) body.height = HOVER;
    actor.play("Neutral");
    // Il arrive en se retournant
    turn.value = turn.target - 0.45;
    if (reduced) turn.value = turn.target;

    body.onLand = (kind) => {
      if (kind !== "flip") return;
      rig.actor.play("Stance");
      state.pose.smile = 1;
    };
    turn.onTurn = () => {
      // Pas encore à l'écran : rien à faire tourner, le texte change aussitôt
      if (state.clock === 0) {
        turn.value = turn.target - (reduced ? 0 : 0.45);
        turn.velocity = 0;
        return false;
      }
      if (reduced || !state.ready) return true;
      // Lancé d'un coup, il ralentit, dépasse un peu, puis se rattrape
      const distance = turn.target - turn.value;
      const direction = Math.sign(distance) || 1;
      const duration = clamp(1.3 * Math.abs(distance) ** 0.6, 0.7, 2.6);
      const kick = (1.7 * Math.abs(distance)) / duration;
      const opposed = turn.velocity * direction < -0.2;
      turn.spin = {
        from: turn.value,
        to: turn.target + OVERSHOOT * direction,
        // S'il tournait déjà dans l'autre sens, il freine avant de repartir
        speed: opposed ? turn.velocity : direction * Math.max(kick, Math.abs(turn.velocity)),
        time: 0,
        duration,
      };
      return true;
    };
    turn.onTap = ({ clientX, clientY }) => {
      const busy = body.airborne || body.windup || Math.abs(turn.velocity) > 0.5;
      if (!state.ready || reduced || busy) return;
      const { left, top, width, height } = gl.domElement.getBoundingClientRect();
      pointer.set(
        ((clientX - left) / width) * 2 - 1,
        1 - ((clientY - top) / height) * 2
      );
      raycaster.setFromCamera(pointer, camera);
      hitBox.min.set(-0.45, FLOOR, -0.35);
      hitBox.max.set(0.45, FLOOR + 1.9, 0.35);
      if (!raycaster.ray.intersectsBox(hitBox)) return;
      rig.actor.play("Neutral");
      body.jump("flip");
      onTrick();
    };
    return () => {
      body.onLand = turn.onTurn = turn.onTap = null;
      turn.spin = null;
    };
  }, [rig, body, turn, camera, gl]);

  const arrive = (delta) => {
    const { reveal, particles } = rig;
    if (state.ready || !state.compiled) return;
    // Le premier rendu prépare les textures : il ne compte pas dans la durée
    if (state.clock === 0) {
      state.clock = 1e-6;
      root.current.visible = true;
      onShown();
      return;
    }
    state.clock += Math.min(delta, 0.05) * (reduced ? 100 : alreadyArrived ? 2 : 1);
    reveal.assemble.value = clamp(state.clock / 1.5, 0, 1);
    reveal.solid.value = smoothstep(state.clock, 0.85, 1.65);
    if (state.clock < 1.65) return;
    state.ready = alreadyArrived = true;
    reveal.solid.value = 2;
    particles.forEach((p) => (p.visible = false));
    onReady();
    if (reduced) body.landings += 1;
    else body.drop(HOVER);
  };

  const chooseAnimation = () => {
    const { actor } = rig;
    const settled = !turn.dragging && Math.abs(turn.value - turn.target) < 0.12;
    if (body.airborne || body.windup) {
      if (actor.current !== "Stance") actor.play("Neutral");
    } else if (Math.abs(turn.velocity) > 0.3) {
      if (!reduced && state.ready) actor.play("Slip");
    } else if (balance.charge > 0) {
      // Le tournis passe d'abord : le geste suivant attend
      actor.play("Neutral");
    } else if (settled && state.ready && state.greeted !== turn.target) {
      state.greeted = turn.target;
      actor.play(STAGE_GESTURES[stageRef.current]);
      if (stageRef.current > 0) state.glance = 1.5;
    } else if (settled && actor.current === "Slip") actor.play("Neutral");

    // Au repos, alterne entre deux attitudes
    if (actor.current === "Neutral" && settled && actor.since > 9) actor.play("Stance");
    else if (actor.current === "Stance" && actor.since > 10) actor.play("Neutral");
  };

  const updatePose = (delta, t) => {
    const { pose } = state;
    const { windup, airborne, kind, airTime, duration } = body;
    const progress = airborne ? clamp(airTime / duration, 0, 1) : 0;
    const landing = !airborne && body.sinceLanding < 0.3;
    const talking = TALKS.includes(rig.actor.current) && rig.actor.since < 5;
    const goal = { swing: 0, spread: 0, elbow: 0, lean: 0, tuck: 0, smile: 0.25, mouth: 0 };

    if (windup) {
      // Élan : bras en arrière, buste penché
      Object.assign(goal, { swing: 0.95, elbow: 0.35, lean: 0.45, smile: 0.6 });
    } else if (airborne && kind === "flip") {
      const grouped = smoothstep(progress, 0.12, 0.4) * (1 - smoothstep(progress, 0.62, 0.88));
      Object.assign(goal, {
        swing: progress < 0.2 ? -2.4 : lerp(-0.7, -1.15, grouped),
        elbow: 0.25 + grouped * 0.8,
        lean: -0.15 + grouped * 0.75,
        tuck: grouped * 0.56,
        smile: 1,
        mouth: 0.35,
      });
    } else if (balance.active) goal.smile = 0;
    else if (landing) Object.assign(goal, { spread: 0.6, elbow: 0.4, lean: 0.16, smile: 0.9 });
    else if (talking)
      goal.mouth = Math.max(0, Math.sin(t * 11) * 0.5 + Math.sin(t * 17.3) * 0.4) * 0.5;
    else if (rig.actor.current === "Waving") goal.smile = 0.85;

    for (const key of Object.keys(goal)) {
      const rate = { smile: 5, mouth: 22, tuck: 22 }[key] ?? 16;
      pose[key] = damp(pose[key], goal[key], rate, delta);
    }
    return progress;
  };

  const updateLook = (delta, t, size) => {
    const { look } = state;
    state.pointerAge += delta;
    state.glance -= delta;

    let yaw, pitch;
    const beside = size.width >= 1024 || size.width > size.height;
    if (state.glance > 0) {
      [yaw, pitch] = beside ? [-0.75, 0.05] : [0, 0.4];
    } else if (state.pointerAge < 4) {
      rig.head.getWorldPosition(point).project(camera);
      yaw = clamp((pointer.x - point.x) * 0.8, -0.85, 0.85);
      pitch = clamp((point.y - pointer.y) * 0.42, -0.4, 0.45);
    } else {
      // Personne ne bouge : il laisse traîner son regard autour de lui
      const beat = Math.floor(t / 3.2);
      yaw = Math.sin(beat * 12.9) * 0.45;
      pitch = Math.sin(beat * 7.3) * 0.12;
    }
    const facing =
      Math.max(0, Math.cos(turn.value * TURN)) * (body.airborne || balance.active || !state.ready ? 0 : 1);
    look.yaw = damp(look.yaw, yaw * facing, 5, delta);
    look.pitch = damp(look.pitch, pitch * facing, 5, delta);
    // Les yeux arrivent avant la tête
    look.eyes = damp(look.eyes ?? 0, yaw * facing, 14, delta);
  };

  // Petit balancement régulier qui montre que le personnage peut tourner
  const tease = (t) => {
    if (turn.interacted || reduced || !state.ready) return 0;
    const beat = (t % 7) - 5;
    return beat > 0 ? Math.sin(beat * TURN) * Math.sin((beat * Math.PI) / 2) * 0.35 : 0;
  };

  useFrame(({ clock, size, viewport }, delta) => {
    const t = clock.elapsedTime;
    const { actor, reveal, sides, hips, spine, chest, neck, head, faces } = rig;
    const { pose, look } = state;
    const stagger = balance.pose;

    step(delta);
    body.update(delta);
    if (!reduced && state.ready)
      balance.update(delta, -turn.velocity, !body.airborne && !body.windup);
    arrive(delta);
    chooseAnimation();
    const progress = updatePose(delta, t);
    updateLook(delta, t, size);

    // 1. Le mouvement capturé
    rig.restore();
    actor.update(delta, body.airborne || body.windup ? 14 : 6);
    rig.capture();

    // 2. Le corps entier : hauteur, orientation, salto autour des hanches
    const group = root.current;
    group.position.y = FLOOR - body.dip + body.height;
    state.wobble = damp(state.wobble ?? 0, tease(t), 10, delta);
    // Il tourne sur lui-même, et cette toupie penche de plus en plus
    yaw.setFromAxisAngle(UP, state.wobble + turn.value * TURN);
    group.quaternion
      .setFromEuler(tilt.set(stagger.tiltX, 0, stagger.tiltZ))
      .multiply(yaw);
    pivot.current.rotation.x =
      body.kind === "flip" ? -TURN * smoothstep(progress, 0.04, 0.96) : 0;

    reveal.base.value = group.position.y;
    reveal.time.value = t;
    reveal.scale.value = size.height * viewport.dpr;

    // 3. Par-dessus : jambes, buste et bras calculés
    group.updateWorldMatrix(true, true);
    pivot.current.getWorldQuaternion(world);
    X.set(1, 0, 0).applyQuaternion(world);
    Y.set(0, 1, 0).applyQuaternion(world);
    Z.set(0, 0, 1).applyQuaternion(world);

    const crouch = body.crouch;
    const bends = Math.abs(crouch) > 1e-3 || pose.tuck > 1e-3 || balance.active;
    if (bends) {
      for (const [i, leg] of sides.entries()) {
        const { lift, out } = stagger.feet[i];
        leg.goal.setFromMatrixPosition(leg.foot.matrixWorld);
        leg.foot.getWorldQuaternion(leg.footRotation);
        // En l'air les genoux remontent ; au sol les pieds ne bougent pas
        leg.goal
          .addScaledVector(Y, pose.tuck + lift)
          .addScaledVector(Z, pose.tuck * 0.3)
          .addScaledVector(X, out * leg.sign);
      }
      hips.position.x += stagger.hipX;
      hips.position.y -= clamp(crouch, -0.03, 0.4) + stagger.drop;
      hips.position.z += stagger.hipZ - clamp(crouch, 0, 0.4) * 0.35;
      hips.updateWorldMatrix(false, true);
      for (const leg of sides) {
        point.copy(Z).addScaledVector(X, leg.sign * 0.25);
        solveLeg(leg, leg.goal, point);
        leg.foot.parent.getWorldQuaternion(world).invert();
        leg.foot.quaternion.copy(world.multiply(leg.footRotation));
        leg.foot.updateWorldMatrix(false, true);
        // Pointes tendues en l'air
        rotateBone(leg.foot, X, pose.tuck * 1.6);
      }
    }

    const { twist } = stagger;
    rotateBone(spine, X, pose.lean + stagger.spineX + clamp(crouch, 0, 0.4) * 0.9);
    rotateBone(spine, Z, stagger.spineZ);
    rotateBone(spine, Y, twist * 0.5);
    rotateBone(chest, Y, twist * 0.5 + look.yaw * 0.16);
    for (const [i, { arm, forearm, sign }] of sides.entries()) {
      const { spread, swing, elbow } = stagger.arms[i];
      rotateBone(arm, Z, (pose.spread + spread) * sign);
      rotateBone(arm, X, pose.swing + swing);
      rotateBone(forearm, X, -pose.elbow - elbow);
    }

    // 4. Le regard, réparti entre le cou, la tête et les yeux
    rotateBone(neck, Y, look.yaw * 0.3 + twist * 0.3);
    rotateBone(neck, Z, stagger.headZ * 0.4);
    rotateBone(head, Y, look.yaw * 0.5 + stagger.headY + twist * 0.3);
    rotateBone(head, X, look.pitch + stagger.headX - pose.lean * 0.6);
    rotateBone(head, Z, stagger.headZ * 0.6);
    for (const { eye, sign } of sides) {
      // Pris de tournis, ses yeux roulent chacun de leur côté
      const gaze = clamp((look.eyes ?? 0) - look.yaw * 0.8, -0.35, 0.35);
      rotateBone(eye, Y, gaze + stagger.eyeY * sign);
      rotateBone(eye, X, stagger.eyeX);
    }

    for (const { morphTargetDictionary, morphTargetInfluences } of faces) {
      morphTargetInfluences[morphTargetDictionary.mouthSmile] = pose.smile;
      morphTargetInfluences[morphTargetDictionary.mouthOpen] = Math.max(pose.mouth, stagger.mouth);
    }
  });

  return (
    <>
      <group ref={root} position-y={FLOOR} visible={false}>
        <group ref={pivot} position-y={HIPS}>
          <primitive object={scene} position-y={-HIPS} dispose={null} />
        </group>
      </group>
      <DizzyStars balance={balance} head={rig.head} />
    </>
  );
}
