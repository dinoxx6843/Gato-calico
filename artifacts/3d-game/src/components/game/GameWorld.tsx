import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import CalicoCat from "./CalicoCat";
import Terrain from "./Terrain";
import Trees from "./Trees";
import { JoystickState } from "@/hooks/useMobileControls";

interface Props {
  joystick: JoystickState;
}

const SPEED = 5;
const MAP_HALF = 48;

export default function GameWorld({ joystick }: Props) {
  const catRef = useRef<THREE.Group>(null);
  const catPosRef = useRef(new THREE.Vector3(0, 0, 0));
  const catRotRef = useRef(0);
  const isMovingRef = useRef(false);

  const [, getKeys] = useKeyboardControls();
  const { camera } = useThree();

  const directionalLightRef = useRef<THREE.DirectionalLight>(null);

  useFrame((_, delta) => {
    const keys = getKeys();

    const forward = keys.forward || joystick.y < -0.3;
    const backward = keys.backward || joystick.y > 0.3;
    const left = keys.left || joystick.x < -0.3;
    const right = keys.right || joystick.x > 0.3;

    let moveX = 0;
    let moveZ = 0;

    if (forward) moveZ -= 1;
    if (backward) moveZ += 1;
    if (left) moveX -= 1;
    if (right) moveX += 1;

    // Also handle joystick analog
    if (Math.abs(joystick.x) > 0.1) moveX = joystick.x;
    if (Math.abs(joystick.y) > 0.1) moveZ = joystick.y;

    isMovingRef.current = moveX !== 0 || moveZ !== 0;

    if (isMovingRef.current) {
      const len = Math.sqrt(moveX * moveX + moveZ * moveZ);
      moveX = (moveX / len) * SPEED * delta;
      moveZ = (moveZ / len) * SPEED * delta;

      const targetAngle = Math.atan2(moveX, moveZ);
      catRotRef.current = targetAngle;

      catPosRef.current.x = THREE.MathUtils.clamp(
        catPosRef.current.x + moveX,
        -MAP_HALF,
        MAP_HALF
      );
      catPosRef.current.z = THREE.MathUtils.clamp(
        catPosRef.current.z + moveZ,
        -MAP_HALF,
        MAP_HALF
      );
    }

    if (catRef.current) {
      catRef.current.position.copy(catPosRef.current);
      catRef.current.rotation.y = catRotRef.current;
    }

    // Follow camera
    const targetCamX = catPosRef.current.x;
    const targetCamZ = catPosRef.current.z + 10;
    camera.position.x += (targetCamX - camera.position.x) * 0.08;
    camera.position.z += (targetCamZ - camera.position.z) * 0.08;
    camera.position.y = 6;
    camera.lookAt(catPosRef.current.x, 0.5, catPosRef.current.z);
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        ref={directionalLightRef}
        position={[30, 50, 30]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={200}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
      />
      <fog attach="fog" args={["#87ceeb", 40, 120]} />
      <Terrain />
      <Trees />
      <group ref={catRef}>
        <CalicoCat isMoving={isMovingRef} />
      </group>
    </>
  );
}
