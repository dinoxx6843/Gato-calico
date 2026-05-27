import { useRef, MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  isMoving: MutableRefObject<boolean>;
}

export default function CalicoCat({ isMoving }: Props) {
  const rootRef          = useRef<THREE.Group>(null);
  const bodyBobRef       = useRef<THREE.Group>(null);
  const headRef          = useRef<THREE.Group>(null);
  const tailSegARef      = useRef<THREE.Group>(null);
  const tailSegBRef      = useRef<THREE.Group>(null);
  const leftFrontRef     = useRef<THREE.Group>(null);
  const rightFrontRef    = useRef<THREE.Group>(null);
  const leftBackRef      = useRef<THREE.Group>(null);
  const rightBackRef     = useRef<THREE.Group>(null);
  const swordRef         = useRef<THREE.Group>(null);
  const leftEyeRef       = useRef<THREE.Group>(null);
  const rightEyeRef      = useRef<THREE.Group>(null);

  // Blink state
  const blinkTimer = useRef(0);
  const blinking   = useRef(false);
  const blinkScale = useRef(1);

  useFrame((state, delta) => {
    const t      = state.clock.elapsedTime;
    const moving = isMoving.current;

    // ── blink logic ──────────────────────────────────────
    blinkTimer.current += delta;
    if (!blinking.current && blinkTimer.current > 3 + Math.sin(t * 0.3) * 1.5) {
      blinking.current  = true;
      blinkTimer.current = 0;
    }
    if (blinking.current) {
      blinkScale.current -= delta * 14;
      if (blinkScale.current <= 0.05) {
        blinkScale.current = 0.05;
        blinking.current   = false;
      }
    } else {
      blinkScale.current = Math.min(1, blinkScale.current + delta * 14);
    }
    if (leftEyeRef.current)  leftEyeRef.current.scale.y  = blinkScale.current;
    if (rightEyeRef.current) rightEyeRef.current.scale.y = blinkScale.current;

    // ── head idle wobble ──────────────────────────────────
    if (headRef.current && !moving) {
      headRef.current.rotation.z = Math.sin(t * 0.9) * 0.06;
      headRef.current.rotation.y = Math.sin(t * 0.55) * 0.08;
    } else if (headRef.current) {
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0, 0.1);
    }

    // ── walk / idle ───────────────────────────────────────
    if (moving) {
      const ws = 9, sw = 0.42;
      if (leftFrontRef.current)  leftFrontRef.current.rotation.x  =  Math.sin(t * ws)          * sw;
      if (rightFrontRef.current) rightFrontRef.current.rotation.x =  Math.sin(t * ws + Math.PI) * sw;
      if (leftBackRef.current)   leftBackRef.current.rotation.x   =  Math.sin(t * ws + Math.PI) * sw;
      if (rightBackRef.current)  rightBackRef.current.rotation.x  =  Math.sin(t * ws)          * sw;
      if (bodyBobRef.current)    bodyBobRef.current.position.y    = Math.abs(Math.sin(t * ws * 0.5)) * 0.04;
      if (swordRef.current)      swordRef.current.rotation.z      = -1.1 + Math.sin(t * ws * 0.5) * 0.35;
    } else {
      const lerp = 0.1;
      if (leftFrontRef.current)  leftFrontRef.current.rotation.x  = THREE.MathUtils.lerp(leftFrontRef.current.rotation.x,  0, lerp);
      if (rightFrontRef.current) rightFrontRef.current.rotation.x = THREE.MathUtils.lerp(rightFrontRef.current.rotation.x, 0, lerp);
      if (leftBackRef.current)   leftBackRef.current.rotation.x   = THREE.MathUtils.lerp(leftBackRef.current.rotation.x,   0, lerp);
      if (rightBackRef.current)  rightBackRef.current.rotation.x  = THREE.MathUtils.lerp(rightBackRef.current.rotation.x,  0, lerp);
      if (bodyBobRef.current)    bodyBobRef.current.scale.y       = 1 + Math.sin(t * 1.4) * 0.018;
      if (swordRef.current)      swordRef.current.rotation.z      = THREE.MathUtils.lerp(swordRef.current.rotation.z, -0.6, 0.07);
    }

    // ── tail wag ─────────────────────────────────────────
    if (tailSegARef.current) tailSegARef.current.rotation.z = Math.sin(t * 2.4) * 0.55;
    if (tailSegBRef.current) tailSegBRef.current.rotation.z = Math.sin(t * 2.4 + 0.6) * 0.45;
  });

  // ── palette ───────────────────────────────────────────────────────────────
  const W  = "#f8f5ee";   // warm white
  const OR = "#d06418";   // calico orange
  const BL = "#1a1a1a";   // near-black
  const PK = "#ffb8c0";   // inner ear / cheek pink
  const NY = "#ffe066";   // amber iris
  const WD = "#7a4820";   // wood dark
  const WL = "#b07838";   // wood light

  return (
    <group ref={rootRef}>
     <group ref={bodyBobRef}>

      {/* ══════════════════════════════════════════════════════
          BODY  —  short & wide, chibi proportions
      ══════════════════════════════════════════════════════ */}
      {/* main body */}
      <mesh position={[0, 0.36, 0]} castShadow>
        <boxGeometry args={[0.7, 0.5, 0.8]} />
        <meshStandardMaterial color={W} roughness={0.85} />
      </mesh>
      {/* orange right-shoulder block */}
      <mesh position={[0.26, 0.46, 0.22]} castShadow>
        <boxGeometry args={[0.32, 0.34, 0.44]} />
        <meshStandardMaterial color={OR} roughness={0.85} />
      </mesh>
      {/* orange back-saddle */}
      <mesh position={[0.12, 0.56, -0.16]} castShadow>
        <boxGeometry args={[0.3, 0.12, 0.38]} />
        <meshStandardMaterial color={OR} roughness={0.85} />
      </mesh>
      {/* black left side */}
      <mesh position={[-0.28, 0.38, -0.06]} castShadow>
        <boxGeometry args={[0.26, 0.38, 0.5]} />
        <meshStandardMaterial color={BL} roughness={0.85} />
      </mesh>
      {/* white belly */}
      <mesh position={[0.04, 0.24, 0.4]}>
        <boxGeometry args={[0.3, 0.26, 0.04]} />
        <meshStandardMaterial color="#ffffff" roughness={0.9} />
      </mesh>

      {/* ══════════════════════════════════════════════════════
          HEAD  —  BIG (chibi: head ≥ body width)
      ══════════════════════════════════════════════════════ */}
      <group ref={headRef} position={[0, 0.88, 0.22]}>
        {/* skull block */}
        <mesh castShadow>
          <boxGeometry args={[0.78, 0.7, 0.72]} />
          <meshStandardMaterial color={W} roughness={0.85} />
        </mesh>

        {/* orange right cheek / forehead */}
        <mesh position={[0.24, 0.1, 0.22]}>
          <boxGeometry args={[0.3, 0.36, 0.32]} />
          <meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        <mesh position={[0.22, 0.28, 0.06]}>
          <boxGeometry args={[0.26, 0.16, 0.46]} />
          <meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>

        {/* black left cheek / top */}
        <mesh position={[-0.22, 0.1, 0.2]}>
          <boxGeometry args={[0.28, 0.32, 0.28]} />
          <meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>
        <mesh position={[-0.18, 0.28, 0.04]}>
          <boxGeometry args={[0.22, 0.14, 0.46]} />
          <meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>

        {/* ── EARS ── big & perky */}
        {/* left ear */}
        <mesh position={[-0.28, 0.52, 0.04]} rotation={[0, 0, -0.22]} castShadow>
          <boxGeometry args={[0.18, 0.28, 0.14]} />
          <meshStandardMaterial color={W} roughness={0.85} />
        </mesh>
        <mesh position={[-0.275, 0.52, 0.06]} rotation={[0, 0, -0.22]}>
          <boxGeometry args={[0.1, 0.18, 0.07]} />
          <meshStandardMaterial color={PK} roughness={0.9} />
        </mesh>
        {/* right ear — orange */}
        <mesh position={[0.28, 0.52, 0.04]} rotation={[0, 0, 0.22]} castShadow>
          <boxGeometry args={[0.18, 0.28, 0.14]} />
          <meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        <mesh position={[0.275, 0.52, 0.06]} rotation={[0, 0, 0.22]}>
          <boxGeometry args={[0.1, 0.18, 0.07]} />
          <meshStandardMaterial color={PK} roughness={0.9} />
        </mesh>

        {/* ── EYES ── cute big squares with layers */}
        {/* LEFT eye */}
        <group ref={leftEyeRef} position={[-0.2, 0.1, 0.37]}>
          {/* white */}
          <mesh>
            <boxGeometry args={[0.16, 0.16, 0.03]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          {/* iris amber */}
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.12, 0.13, 0.03]} />
            <meshStandardMaterial color={NY} emissive={NY} emissiveIntensity={0.5} />
          </mesh>
          {/* pupil */}
          <mesh position={[0.01, 0, 0.04]}>
            <boxGeometry args={[0.06, 0.1, 0.03]} />
            <meshStandardMaterial color="#080808" />
          </mesh>
          {/* sparkle top-right */}
          <mesh position={[0.046, 0.05, 0.06]}>
            <boxGeometry args={[0.03, 0.03, 0.015]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
          </mesh>
          {/* sparkle bottom-right (small) */}
          <mesh position={[0.046, -0.03, 0.06]}>
            <boxGeometry args={[0.016, 0.016, 0.015]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
          </mesh>
        </group>

        {/* RIGHT eye */}
        <group ref={rightEyeRef} position={[0.2, 0.1, 0.37]}>
          <mesh>
            <boxGeometry args={[0.16, 0.16, 0.03]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.12, 0.13, 0.03]} />
            <meshStandardMaterial color={NY} emissive={NY} emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[-0.01, 0, 0.04]}>
            <boxGeometry args={[0.06, 0.1, 0.03]} />
            <meshStandardMaterial color="#080808" />
          </mesh>
          <mesh position={[0.046, 0.05, 0.06]}>
            <boxGeometry args={[0.03, 0.03, 0.015]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
          </mesh>
          <mesh position={[0.046, -0.03, 0.06]}>
            <boxGeometry args={[0.016, 0.016, 0.015]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
          </mesh>
        </group>

        {/* ── NOSE ── tiny cute */}
        <mesh position={[0, -0.06, 0.37]}>
          <boxGeometry args={[0.06, 0.04, 0.03]} />
          <meshStandardMaterial color="#ff7090" emissive="#ff2060" emissiveIntensity={0.2} />
        </mesh>

        {/* ── MOUTH ── two tiny boxes = smile */}
        <mesh position={[-0.04, -0.12, 0.37]} rotation={[0, 0, 0.4]}>
          <boxGeometry args={[0.06, 0.016, 0.015]} />
          <meshStandardMaterial color="#cc4466" />
        </mesh>
        <mesh position={[0.04, -0.12, 0.37]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.06, 0.016, 0.015]} />
          <meshStandardMaterial color="#cc4466" />
        </mesh>

        {/* ── BLUSH CHEEKS ── light pink boxes */}
        <mesh position={[-0.34, -0.06, 0.34]}>
          <boxGeometry args={[0.12, 0.06, 0.02]} />
          <meshStandardMaterial color="#ffaaaa" transparent opacity={0.5} />
        </mesh>
        <mesh position={[0.34, -0.06, 0.34]}>
          <boxGeometry args={[0.12, 0.06, 0.02]} />
          <meshStandardMaterial color="#ffaaaa" transparent opacity={0.5} />
        </mesh>

        {/* ── WHISKERS ── */}
        {([-0.08, -0.13] as number[]).map((y, i) => (
          <group key={i}>
            <mesh position={[-0.32, y, 0.37]} rotation={[0, 0, i === 0 ? 0.1 : -0.06]}>
              <boxGeometry args={[0.22, 0.006, 0.005]} />
              <meshStandardMaterial color="#ddddcc" />
            </mesh>
            <mesh position={[0.32, y, 0.37]} rotation={[0, 0, i === 0 ? -0.1 : 0.06]}>
              <boxGeometry args={[0.22, 0.006, 0.005]} />
              <meshStandardMaterial color="#ddddcc" />
            </mesh>
          </group>
        ))}
      </group>

      {/* ══════════════════════════════════════════════════════
          LEGS  —  stubby little boxes, pivot from top
      ══════════════════════════════════════════════════════ */}
      {/* left front — orange */}
      <group ref={leftFrontRef} position={[-0.23, 0.16, 0.3]}>
        <mesh position={[0, -0.14, 0]} castShadow>
          <boxGeometry args={[0.22, 0.28, 0.22]} />
          <meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        {/* paw */}
        <mesh position={[0, -0.3, 0.03]}>
          <boxGeometry args={[0.22, 0.08, 0.26]} />
          <meshStandardMaterial color={OR} roughness={0.9} />
        </mesh>
      </group>
      {/* right front — white */}
      <group ref={rightFrontRef} position={[0.23, 0.18, 0.3]}>
        <mesh position={[0, -0.14, 0]} castShadow>
          <boxGeometry args={[0.22, 0.28, 0.22]} />
          <meshStandardMaterial color={W} roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.3, 0.03]}>
          <boxGeometry args={[0.22, 0.08, 0.26]} />
          <meshStandardMaterial color={W} roughness={0.9} />
        </mesh>
      </group>
      {/* left back — black */}
      <group ref={leftBackRef} position={[-0.25, 0.14, -0.28]}>
        <mesh position={[0, -0.14, 0]} castShadow>
          <boxGeometry args={[0.24, 0.3, 0.24]} />
          <meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.3, 0.03]}>
          <boxGeometry args={[0.24, 0.08, 0.28]} />
          <meshStandardMaterial color={BL} roughness={0.9} />
        </mesh>
      </group>
      {/* right back — white */}
      <group ref={rightBackRef} position={[0.25, 0.14, -0.28]}>
        <mesh position={[0, -0.14, 0]} castShadow>
          <boxGeometry args={[0.24, 0.3, 0.24]} />
          <meshStandardMaterial color={W} roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.3, 0.03]}>
          <boxGeometry args={[0.24, 0.08, 0.28]} />
          <meshStandardMaterial color={W} roughness={0.9} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════
          TAIL  —  three box segments, wagging from root
      ══════════════════════════════════════════════════════ */}
      <group position={[0, 0.42, -0.42]}>
        {/* segment A — pivots */}
        <group ref={tailSegARef}>
          <mesh position={[0, 0, -0.18]} rotation={[-0.5, 0, 0]} castShadow>
            <boxGeometry args={[0.12, 0.12, 0.3]} />
            <meshStandardMaterial color={W} roughness={0.85} />
          </mesh>
          {/* segment B — pivots inside A */}
          <group ref={tailSegBRef} position={[0, 0.04, -0.35]}>
            <mesh position={[0, 0, -0.16]} rotation={[-0.3, 0, 0]} castShadow>
              <boxGeometry args={[0.11, 0.11, 0.28]} />
              <meshStandardMaterial color={BL} roughness={0.85} />
            </mesh>
            {/* tip */}
            <mesh position={[0, 0.04, -0.33]} castShadow>
              <boxGeometry args={[0.1, 0.1, 0.14]} />
              <meshStandardMaterial color={OR} roughness={0.85} />
            </mesh>
          </group>
        </group>
      </group>

      {/* ══════════════════════════════════════════════════════
          WOODEN SWORD  —  held in right paw
      ══════════════════════════════════════════════════════ */}
      <group ref={swordRef} position={[0.44, 0.28, 0.32]} rotation={[0.25, 0.1, -0.9]}>
        {/* pommel */}
        <mesh position={[0, -0.42, 0]} castShadow>
          <boxGeometry args={[0.11, 0.1, 0.1]} />
          <meshStandardMaterial color={WD} roughness={0.9} />
        </mesh>
        {/* grip */}
        <mesh position={[0, -0.24, 0]} castShadow>
          <boxGeometry args={[0.07, 0.3, 0.07]} />
          <meshStandardMaterial color={WD} roughness={0.9} />
        </mesh>
        {/* guard */}
        <mesh position={[0, -0.07, 0]} castShadow>
          <boxGeometry args={[0.3, 0.055, 0.055]} />
          <meshStandardMaterial color={WD} roughness={0.85} />
        </mesh>
        {/* blade */}
        <mesh position={[0, 0.38, 0]} castShadow>
          <boxGeometry args={[0.065, 0.76, 0.032]} />
          <meshStandardMaterial color={WL} roughness={0.72} />
        </mesh>
        {/* edge highlight */}
        <mesh position={[0.03, 0.38, 0]}>
          <boxGeometry args={[0.009, 0.7, 0.026]} />
          <meshStandardMaterial color="#ddb060" roughness={0.45} metalness={0.15} />
        </mesh>
      </group>

     </group>
    </group>
  );
}
