import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import CalicoCat from "./CalicoCat";
import Terrain from "./Terrain";
import Trees from "./Trees";
import { JoystickState } from "@/hooks/useMobileControls";
import { TREE_DATA } from "@/lib/treeData";

interface Props {
  joystick: JoystickState;
  jumpPressedRef: React.MutableRefObject<boolean>;
  attackPressedRef: React.MutableRefObject<boolean>;
}

const SPEED    = 5.5;
const MAP_HALF = 48.5;
const GRAVITY  = 22;
const JUMP_VEL = 8.5;
const CAT_R    = 0.42;   // cat collision radius

export default function GameWorld({ joystick, jumpPressedRef, attackPressedRef }: Props) {
  const catRef        = useRef<THREE.Group>(null);
  const catPosRef     = useRef(new THREE.Vector3(0, 0, 0));
  const catRotRef     = useRef(0);
  const isMovingRef   = useRef(false);
  const isAttackingRef= useRef(false);
  const velYRef       = useRef(0);
  const groundedRef   = useRef(true);

  const [, getKeys]   = useKeyboardControls();
  const { camera }    = useThree();

  useFrame((_, delta) => {
    const keys = getKeys();
    const dt   = Math.min(delta, 0.05); // cap to avoid huge steps

    // ── jump ─────────────────────────────────────────
    if ((keys.jump || jumpPressedRef.current) && groundedRef.current) {
      velYRef.current    = JUMP_VEL;
      groundedRef.current = false;
    }
    jumpPressedRef.current = false;

    // ── attack ───────────────────────────────────────
    if (attackPressedRef.current) {
      isAttackingRef.current  = true;
      attackPressedRef.current = false;
    }

    // ── horizontal movement ───────────────────────────
    let mx = 0, mz = 0;
    if (keys.forward  || joystick.y < -0.25) mz -= 1;
    if (keys.backward || joystick.y >  0.25) mz += 1;
    if (keys.left     || joystick.x < -0.25) mx -= 1;
    if (keys.right    || joystick.x >  0.25) mx += 1;

    // Analog override
    if (Math.abs(joystick.x) > 0.1) mx = joystick.x;
    if (Math.abs(joystick.y) > 0.1) mz = joystick.y;

    isMovingRef.current = (mx !== 0 || mz !== 0);

    if (isMovingRef.current) {
      const len = Math.sqrt(mx * mx + mz * mz);
      mx = (mx / len) * SPEED * dt;
      mz = (mz / len) * SPEED * dt;
      catRotRef.current = Math.atan2(mx, mz);
    }

    // ── gravity & vertical ────────────────────────────
    velYRef.current    -= GRAVITY * dt;
    catPosRef.current.y += velYRef.current * dt;

    if (catPosRef.current.y <= 0) {
      catPosRef.current.y = 0;
      velYRef.current      = 0;
      groundedRef.current  = true;
    }

    // ── apply horizontal movement ─────────────────────
    const newX = THREE.MathUtils.clamp(catPosRef.current.x + mx, -MAP_HALF, MAP_HALF);
    const newZ = THREE.MathUtils.clamp(catPosRef.current.z + mz, -MAP_HALF, MAP_HALF);

    // ── tree collision ────────────────────────────────
    let resolvedX = newX;
    let resolvedZ = newZ;

    for (const tree of TREE_DATA) {
      const dx   = resolvedX - tree.x;
      const dz   = resolvedZ - tree.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      const min  = tree.collisionR + CAT_R;
      if (dist < min && dist > 0.001) {
        const push  = min - dist;
        resolvedX  += (dx / dist) * push;
        resolvedZ  += (dz / dist) * push;
      }
    }

    // Clamp again after collision push
    catPosRef.current.x = THREE.MathUtils.clamp(resolvedX, -MAP_HALF, MAP_HALF);
    catPosRef.current.z = THREE.MathUtils.clamp(resolvedZ, -MAP_HALF, MAP_HALF);

    // ── apply to mesh ─────────────────────────────────
    if (catRef.current) {
      catRef.current.position.copy(catPosRef.current);
      catRef.current.rotation.y = catRotRef.current;
    }

    // ── follow camera (smooth) ────────────────────────
    const targetCX = catPosRef.current.x;
    const targetCZ = catPosRef.current.z + 10;
    camera.position.x  = THREE.MathUtils.lerp(camera.position.x, targetCX, 0.08);
    camera.position.z  = THREE.MathUtils.lerp(camera.position.z, targetCZ, 0.08);
    // Camera rises slightly while jumping
    const targetCY = 6 + catPosRef.current.y * 0.4;
    camera.position.y  = THREE.MathUtils.lerp(camera.position.y, targetCY, 0.1);
    camera.lookAt(catPosRef.current.x, catPosRef.current.y + 0.8, catPosRef.current.z);
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[30, 50, 30]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={200}
        shadow-camera-left={-65}
        shadow-camera-right={65}
        shadow-camera-top={65}
        shadow-camera-bottom={-65}
      />
      <fog attach="fog" args={["#87ceeb", 50, 130]} />
      <Terrain />
      <Trees />
      <group ref={catRef}>
        <CalicoCat isMoving={isMovingRef} isAttacking={isAttackingRef} />
      </group>
    </>
  );
}
