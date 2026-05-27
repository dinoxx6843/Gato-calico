import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import CalicoCat from "./CalicoCat";
import Terrain from "./Terrain";
import Trees from "./Trees";
import Village from "./Village";
import NPCCats from "./NPCCats";
import { JoystickState } from "@/hooks/useMobileControls";
import { TREE_DATA } from "@/lib/treeData";

interface Props {
  joystick: JoystickState;
  jumpPressedRef: React.MutableRefObject<boolean>;
  attackPressedRef: React.MutableRefObject<boolean>;
}

const SPEED      = 5.5;
const MAP_HALF   = 97.5;   // walls at ±100
const GRAVITY    = 22;
const JUMP_VEL   = 8.5;
const CAT_R      = 0.42;
const GATE_HALF_X= 4.8;    // gate opening half-width
const GATE_OUTER = 104;    // how far through the gate cat can walk

export default function GameWorld({ joystick, jumpPressedRef, attackPressedRef }: Props) {
  const catRef         = useRef<THREE.Group>(null);
  const catPosRef      = useRef(new THREE.Vector3(0, 0, 0));
  const catRotRef      = useRef(0);
  const isMovingRef    = useRef(false);
  const isAttackingRef = useRef(false);
  const velYRef        = useRef(0);
  const groundedRef    = useRef(true);

  const [, getKeys] = useKeyboardControls();
  const { camera }  = useThree();

  useFrame((_, delta) => {
    const keys = getKeys();
    const dt   = Math.min(delta, 0.05);

    // jump
    if ((keys.jump || jumpPressedRef.current) && groundedRef.current) {
      velYRef.current     = JUMP_VEL;
      groundedRef.current = false;
    }
    jumpPressedRef.current = false;

    // attack
    if (attackPressedRef.current) {
      isAttackingRef.current   = true;
      attackPressedRef.current = false;
    }

    // horizontal movement
    let mx = 0, mz = 0;
    if (keys.forward  || joystick.y < -0.25) mz -= 1;
    if (keys.backward || joystick.y >  0.25) mz += 1;
    if (keys.left     || joystick.x < -0.25) mx -= 1;
    if (keys.right    || joystick.x >  0.25) mx += 1;
    if (Math.abs(joystick.x) > 0.1) mx = joystick.x;
    if (Math.abs(joystick.y) > 0.1) mz = joystick.y;

    isMovingRef.current = (mx !== 0 || mz !== 0);

    if (isMovingRef.current) {
      const len = Math.sqrt(mx * mx + mz * mz);
      mx = (mx / len) * SPEED * dt;
      mz = (mz / len) * SPEED * dt;
      catRotRef.current = Math.atan2(mx, mz);
    }

    // gravity
    velYRef.current    -= GRAVITY * dt;
    catPosRef.current.y += velYRef.current * dt;
    if (catPosRef.current.y <= 0) {
      catPosRef.current.y = 0;
      velYRef.current     = 0;
      groundedRef.current = true;
    }

    // horizontal movement candidate
    const newX = catPosRef.current.x + mx;
    const newZ = catPosRef.current.z + mz;

    // tree collision
    let rx = newX, rz = newZ;
    for (const tree of TREE_DATA) {
      const dx = rx - tree.x, dz = rz - tree.z;
      const d  = Math.sqrt(dx * dx + dz * dz);
      const mn = tree.collisionR + CAT_R;
      if (d < mn && d > 0.001) { rx += (dx / d) * (mn - d); rz += (dz / d) * (mn - d); }
    }

    // map bounds — gate in south wall allows pass-through at x≈0
    const inGateX = Math.abs(rx) < GATE_HALF_X;
    const maxZ    = inGateX ? GATE_OUTER : MAP_HALF;

    catPosRef.current.x = THREE.MathUtils.clamp(rx, -MAP_HALF, MAP_HALF);
    catPosRef.current.z = THREE.MathUtils.clamp(rz, -MAP_HALF, maxZ);

    // apply to mesh
    if (catRef.current) {
      catRef.current.position.copy(catPosRef.current);
      catRef.current.rotation.y = catRotRef.current;
    }

    // smooth camera follow
    const targetCX = catPosRef.current.x;
    const targetCZ = catPosRef.current.z + 10;
    const targetCY = 6 + catPosRef.current.y * 0.4;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCX, 0.08);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCZ, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCY, 0.1);
    camera.lookAt(catPosRef.current.x, catPosRef.current.y + 0.8, catPosRef.current.z);
  });

  return (
    <>
      <ambientLight intensity={0.52} />
      <directionalLight
        position={[40, 60, 40]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={300}
        shadow-camera-left={-130}
        shadow-camera-right={130}
        shadow-camera-top={130}
        shadow-camera-bottom={-130}
      />
      {/* Fill light from opposite side */}
      <directionalLight position={[-30, 20, -30]} intensity={0.28} color="#a0c8ff" />
      <fog attach="fog" args={["#b8d8f0", 80, 220]} />

      <Terrain />
      <Trees />
      <Village />
      <NPCCats />

      <group ref={catRef}>
        <CalicoCat isMoving={isMovingRef} isAttacking={isAttackingRef} />
      </group>
    </>
  );
}
