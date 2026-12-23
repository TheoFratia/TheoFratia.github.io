import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useFBX, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { LoopOnce, MathUtils } from "three";

import avatarScene from "../assets/3d/avatar.glb";
import edgeSlipFBX from "../assets/3d/Edge Slip.fbx";
import neutralIdleFBX from "../assets/3d/Neutral Idle.fbx";
import talkingFBX from "../assets/3d/Talking.fbx";
import wavingFBX from "../assets/3d/Waving.fbx";
import yellingFBX from "../assets/3d/Yelling.fbx";
import { prefersReducedMotion } from "../utils/motion";

const FLOOR = -0.95;
const FADE_SPEED = 7;

// Geste joué une fois à l'arrivée sur chaque texte, avant de revenir au repos
const GESTURES = ["Waving", "Talking", "Yelling"];

const toClip = ({ animations }, name) => {
  const clip = animations[0].clone();
  clip.name = name;
  clip.tracks.forEach((track) => {
    track.name = track.name.replace("mixamorig", "");
  });
  return clip;
};

export function Avatar({ turn, step, stage, onReady }) {
  const avatarRef = useRef();
  const { nodes, materials } = useGLTF(avatarScene);

  const edgeSlip = useFBX(edgeSlipFBX);
  const neutral = useFBX(neutralIdleFBX);
  const talking = useFBX(talkingFBX);
  const waving = useFBX(wavingFBX);
  const yelling = useFBX(yellingFBX);

  const clips = useMemo(
    () => [
      toClip(edgeSlip, "EdgeSlip"),
      toClip(neutral, "Neutral"),
      toClip(talking, "Talking"),
      toClip(waving, "Waving"),
      toClip(yelling, "Yelling"),
    ],
    [edgeSlip, neutral, talking, waving, yelling]
  );
  const { actions } = useAnimations(clips, avatarRef);

  const current = useRef("Neutral");
  const greetedStep = useRef(null);
  const teaseClock = useRef(0);
  const look = useRef({ x: 0, y: 0 });
  const reduced = useMemo(prefersReducedMotion, []);

  useEffect(() => {
    Object.entries(actions).forEach(([name, action]) => {
      if (GESTURES.includes(name)) {
        action.setLoop(LoopOnce, 1);
        action.clampWhenFinished = true;
      }
      action.play().setEffectiveWeight(name === "Neutral" ? 1 : 0);
    });
    onReady();
  }, [actions]);

  const start = (name) => {
    if (current.current === name) return;
    current.current = name;
    if (name !== "Neutral") actions[name].reset().play();
  };

  const updateAnimation = (delta) => {
    const settled =
      !turn.dragging && Math.abs(turn.value - turn.target) < 0.15;

    if (turn.dragging && Math.abs(turn.velocity) > 0.25) {
      start("EdgeSlip");
    } else if (settled) {
      if (greetedStep.current !== turn.target) {
        greetedStep.current = turn.target;
        start(GESTURES[stage]);
      } else if (current.current === "EdgeSlip") {
        start("Neutral");
      }
    }

    const action = actions[current.current];
    if (
      GESTURES.includes(current.current) &&
      action.time > action.getClip().duration - 0.5
    )
      start("Neutral");

    // Fondu continu : même interrompu, l'enchaînement ne saute jamais
    const k = 1 - Math.exp(-FADE_SPEED * delta);
    Object.entries(actions).forEach(([name, a]) => {
      const goal = name === current.current ? 1 : 0;
      a.setEffectiveWeight(MathUtils.lerp(a.weight, goal, k));
    });
  };

  // Petit balancement régulier qui montre que le personnage peut tourner
  const tease = (delta) => {
    if (turn.interacted || reduced) return 0;
    teaseClock.current += delta;
    const t = (teaseClock.current % 6) - 4;
    return t > 0 ? Math.sin(t * Math.PI * 2) * Math.sin((t * Math.PI) / 2) * 0.5 : 0;
  };

  useFrame(({ pointer }, delta) => {
    step(delta);
    updateAnimation(delta);

    const avatar = avatarRef.current;
    const wobble = tease(delta);
    avatar.rotation.y = MathUtils.damp(
      avatar.userData.wobble ?? 0, wobble, 10, delta
    );
    avatar.userData.wobble = avatar.rotation.y;
    avatar.rotation.y -= turn.value * Math.PI * 2;
    // S'incline légèrement dans le sens de la rotation
    avatar.rotation.z = MathUtils.clamp(turn.velocity * 0.04, -0.08, 0.08);

    // La tête suit le curseur, seulement quand le personnage est de face
    const facing = Math.max(0, Math.cos(turn.value * Math.PI * 2));
    const { x, y } = look.current;
    look.current = {
      x: MathUtils.damp(x, pointer.x * 0.35 * facing, 4, delta),
      y: MathUtils.damp(y, -pointer.y * 0.18 * facing, 4, delta),
    };
    nodes.Head.rotation.y += look.current.x;
    nodes.Head.rotation.x += look.current.y;
  });

  return (
    <group ref={avatarRef} position={[0, FLOOR, 0]} dispose={null}>
      <primitive object={nodes.Hips} />
      <skinnedMesh
        name="EyeLeft"
        geometry={nodes.EyeLeft.geometry}
        material={materials.Wolf3D_Eye}
        skeleton={nodes.EyeLeft.skeleton}
        morphTargetDictionary={nodes.EyeLeft.morphTargetDictionary}
        morphTargetInfluences={nodes.EyeLeft.morphTargetInfluences}
      />
      <skinnedMesh
        name="EyeRight"
        geometry={nodes.EyeRight.geometry}
        material={materials.Wolf3D_Eye}
        skeleton={nodes.EyeRight.skeleton}
        morphTargetDictionary={nodes.EyeRight.morphTargetDictionary}
        morphTargetInfluences={nodes.EyeRight.morphTargetInfluences}
      />
      <skinnedMesh
        name="Wolf3D_Head"
        geometry={nodes.Wolf3D_Head.geometry}
        material={materials.Wolf3D_Skin}
        skeleton={nodes.Wolf3D_Head.skeleton}
        morphTargetDictionary={nodes.Wolf3D_Head.morphTargetDictionary}
        morphTargetInfluences={nodes.Wolf3D_Head.morphTargetInfluences}
      />
      <skinnedMesh
        name="Wolf3D_Teeth"
        geometry={nodes.Wolf3D_Teeth.geometry}
        material={materials.Wolf3D_Teeth}
        skeleton={nodes.Wolf3D_Teeth.skeleton}
        morphTargetDictionary={nodes.Wolf3D_Teeth.morphTargetDictionary}
        morphTargetInfluences={nodes.Wolf3D_Teeth.morphTargetInfluences}
      />
      <skinnedMesh
        geometry={nodes.Wolf3D_Body.geometry}
        material={materials.Wolf3D_Body}
        skeleton={nodes.Wolf3D_Body.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Wolf3D_Outfit_Bottom.geometry}
        material={materials.Wolf3D_Outfit_Bottom}
        skeleton={nodes.Wolf3D_Outfit_Bottom.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Wolf3D_Outfit_Footwear.geometry}
        material={materials.Wolf3D_Outfit_Footwear}
        skeleton={nodes.Wolf3D_Outfit_Footwear.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Wolf3D_Outfit_Top.geometry}
        material={materials.Wolf3D_Outfit_Top}
        skeleton={nodes.Wolf3D_Outfit_Top.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Wolf3D_Hair.geometry}
        material={materials.Wolf3D_Hair}
        skeleton={nodes.Wolf3D_Hair.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Wolf3D_Glasses.geometry}
        material={materials.Wolf3D_Glasses}
        skeleton={nodes.Wolf3D_Glasses.skeleton}
      />
    </group>
  );
}

export default Avatar;
