import { a } from "@react-spring/three";
import { useEffect, useRef, useMemo } from "react";
import { useGLTF, useFBX, useAnimations } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";

import avatarScene from "../assets/3d/avatar.glb";
import edgeSlipFBX from "../assets/3d/Edge Slip.fbx";
import neutralIdleFBX from "../assets/3d/Neutral Idle.fbx";
import offensiveIdleFBX from "../assets/3d/Offensive Idle.fbx";
import talkingFBX from "../assets/3d/Talking.fbx";
import wavingFBX from "../assets/3d/Waving.fbx";
import yellingFBX from "../assets/3d/Yelling.fbx";


export function Avatar({
  isRotating,
  setIsRotating,
  setCurrentStage,
  ...props
}) {
  const avatarRef = useRef();
  const { gl, viewport } = useThree();
  const { nodes, materials } = useGLTF(avatarScene);

  const { animations: edgeSlipAnimations } = useFBX(edgeSlipFBX);
  const { animations: neutralIdleAnimations } = useFBX(neutralIdleFBX);
  const { animations: offensiveIdleAnimations } = useFBX(offensiveIdleFBX);
  const { animations: talkingAnimations } = useFBX(talkingFBX);
  const { animations: wavingAnimations } = useFBX(wavingFBX);
  const { animations: yellingAnimations } = useFBX(yellingFBX);

  const allAnimations = useMemo(() => {
    const processClip = (clips, name) => {
      if (clips && clips.length > 0) {
        const clip = clips[0].clone();
        clip.name = name;
        clip.tracks.forEach((track) => {
          track.name = track.name.replace("mixamorig", "");
        });
        return clip;
      }
      return null;
    };

    return [
      processClip(edgeSlipAnimations, "EdgeSlip"),
      processClip(neutralIdleAnimations, "Neutral"),
      processClip(offensiveIdleAnimations, "OffensiveIdle"),
      processClip(talkingAnimations, "Talking"),
      processClip(wavingAnimations, "Waving"),
      processClip(yellingAnimations, "Yelling"),
    ].filter(Boolean);
  }, [
    edgeSlipAnimations,
    neutralIdleAnimations,
    offensiveIdleAnimations,
    talkingAnimations,
    wavingAnimations,
    yellingAnimations,
  ]);

  const { actions } = useAnimations(allAnimations, avatarRef);

  const currentAnimationName = useRef("");
  const previousAnimationName = useRef("");
  const hasWaved = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      hasWaved.current = true;
    }, 3500); // Laisse l'animation Waving jouer environ 3.5s
    return () => clearTimeout(timer);
  }, []);

  const crossfade = (nextAnim) => {
    if (currentAnimationName.current !== nextAnim) {
      previousAnimationName.current = currentAnimationName.current;
      currentAnimationName.current = nextAnim;

      const nextAction = actions[nextAnim];
      const prevAction = actions[previousAnimationName.current];

      if (nextAction) {
        nextAction.reset().fadeIn(0.5).play();
      }
      if (prevAction) {
        prevAction.fadeOut(0.5);
      }
    }
  };

  // Use a ref for the last mouse x position
  const lastX = useRef(0);
  // Use a ref for rotation speed
  const rotationSpeed = useRef(0.087);
  // Define a damping factor to control rotation damping
  const dampingFactor = 0.95;

  // Handle pointer (mouse or touch) down event
  const handlePointerDown = (event) => {
    event.stopPropagation();
    event.preventDefault();
    setIsRotating(true);

    // Calculate the clientX based on whether it's a touch event or a mouse event
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;

    // Store the current clientX position for reference
    lastX.current = clientX;
  };

  // Handle pointer (mouse or touch) up event
  const handlePointerUp = (event) => {
    event.stopPropagation();
    event.preventDefault();
    setIsRotating(false);
  };

  // Handle pointer (mouse or touch) move event
  const handlePointerMove = (event) => {
    event.stopPropagation();
    event.preventDefault();
    if (isRotating) {
      // If rotation is enabled, calculate the change in clientX position
      const clientX = event.touches ? event.touches[0].clientX : event.clientX;

      // calculate the change in the horizontal position of the mouse cursor or touch input,
      // relative to the viewport's width
      const delta = (clientX - lastX.current) / viewport.width;

      // Update the avatar's rotation based on the mouse/touch movement
      avatarRef.current.rotation.y += delta * 0.03 * Math.PI;

      // Update the reference for the last clientX position
      lastX.current = clientX;

      // Update the rotation speed
      rotationSpeed.current = delta * 0.01 * Math.PI;
    }
  };

  // Handle keydown events
  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      if (!isRotating) setIsRotating(true);

      avatarRef.current.rotation.y += 0.005 * Math.PI;
      rotationSpeed.current = 0.007;
    } else if (event.key === "ArrowRight") {
      if (!isRotating) setIsRotating(true);

      avatarRef.current.rotation.y -= 0.005 * Math.PI;
      rotationSpeed.current = -0.01;
    }
  };

  // Handle keyup events
  const handleKeyUp = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      setIsRotating(false);
    }
  };


  useEffect(() => {
    // Add event listeners for pointer and keyboard events
    const canvas = gl.domElement;
    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    // Remove event listeners when component unmounts
    return () => {
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gl, handlePointerDown, handlePointerUp, handlePointerMove]);

  // This function is called on each frame update
  useFrame(() => {
    if (!isRotating) {
      // Apply damping factor
      rotationSpeed.current *= dampingFactor;

      // Stop rotation when speed is very small
      if (Math.abs(rotationSpeed.current) < 0.001) {
        rotationSpeed.current = 0;
      }

      avatarRef.current.rotation.y += rotationSpeed.current;
    }

    const rotation = avatarRef.current.rotation.y;

    const normalizedRotation =
      ((rotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

    let stage = null;
    switch (true) {
      case normalizedRotation >= 0 && normalizedRotation <= 1.2:
        stage = 1;
        break;
      case normalizedRotation >= 2.2 && normalizedRotation <= 3.5:
        stage = 2;
        break;
      case normalizedRotation >= 4.5 && normalizedRotation <= 5.2:
        stage = 3;
        break;
      default:
        stage = null;
    }

    setCurrentStage(stage);

    // Update animations
    if (hasWaved.current) {
      if (isRotating) {
        crossfade("EdgeSlip");
      } else {
        if (stage === 1) crossfade("Neutral");
        else if (stage === 2) crossfade("Talking");
        else if (stage === 3) crossfade("Yelling");
        else crossfade("OffensiveIdle");
      }
    } else {
      crossfade("Waving");
    }
  });

  return (
    <a.group ref={avatarRef} {...props} dispose={null}>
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
    </a.group>
  );
}

export default Avatar;
