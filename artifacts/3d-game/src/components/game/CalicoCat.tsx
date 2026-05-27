import { useRef, MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  isMoving: MutableRefObject<boolean>;
  isAttacking: MutableRefObject<boolean>;
}

export default function CalicoCat({ isMoving, isAttacking }: Props) {
  const bodyBobRef    = useRef<THREE.Group>(null);
  const headRef       = useRef<THREE.Group>(null);
  const tailSegARef   = useRef<THREE.Group>(null);
  const tailSegBRef   = useRef<THREE.Group>(null);
  const tailTipRef    = useRef<THREE.Group>(null);
  const leftFrontRef  = useRef<THREE.Group>(null);
  const rightFrontRef = useRef<THREE.Group>(null);
  const leftBackRef   = useRef<THREE.Group>(null);
  const rightBackRef  = useRef<THREE.Group>(null);
  const swordRef      = useRef<THREE.Group>(null);
  const leftEyeRef    = useRef<THREE.Group>(null);
  const rightEyeRef   = useRef<THREE.Group>(null);

  const blinkTimer = useRef(0);
  const blinking   = useRef(false);
  const blinkScale = useRef(1);
  const atkPhase   = useRef(0);
  const atkTimer   = useRef(0);

  useFrame(({ clock }, delta) => {
    const t      = clock.elapsedTime;
    const moving = isMoving.current;

    // ── blink ─────────────────────────────────────────
    blinkTimer.current += delta;
    if (!blinking.current && blinkTimer.current > 3.5 + Math.sin(t * 0.3) * 1.2) {
      blinking.current = true; blinkTimer.current = 0;
    }
    blinking.current
      ? (blinkScale.current = Math.max(0.05, blinkScale.current - delta * 18),
         blinkScale.current <= 0.05 && (blinking.current = false))
      : (blinkScale.current = Math.min(1, blinkScale.current + delta * 18));
    if (leftEyeRef.current)  leftEyeRef.current.scale.y  = blinkScale.current;
    if (rightEyeRef.current) rightEyeRef.current.scale.y = blinkScale.current;

    // ── head idle sway ─────────────────────────────────
    if (headRef.current) {
      headRef.current.rotation.z = Math.sin(t * 1.1) * (moving ? 0.03 : 0.07);
      headRef.current.rotation.y = Math.sin(t * 0.6)  * (moving ? 0.04 : 0.09);
    }

    // ── legs & body bob ────────────────────────────────
    if (moving) {
      const ws = 9.5, sw = 0.48;
      leftFrontRef.current  && (leftFrontRef.current.rotation.x  =  Math.sin(t * ws)           * sw);
      rightFrontRef.current && (rightFrontRef.current.rotation.x =  Math.sin(t * ws + Math.PI) * sw);
      leftBackRef.current   && (leftBackRef.current.rotation.x   =  Math.sin(t * ws + Math.PI) * sw);
      rightBackRef.current  && (rightBackRef.current.rotation.x  =  Math.sin(t * ws)           * sw);
      bodyBobRef.current    && (bodyBobRef.current.position.y     = Math.abs(Math.sin(t * ws * 0.5)) * 0.05);
    } else {
      const lr = 0.08;
      leftFrontRef.current  && (leftFrontRef.current.rotation.x  = THREE.MathUtils.lerp(leftFrontRef.current.rotation.x,  0, lr));
      rightFrontRef.current && (rightFrontRef.current.rotation.x = THREE.MathUtils.lerp(rightFrontRef.current.rotation.x, 0, lr));
      leftBackRef.current   && (leftBackRef.current.rotation.x   = THREE.MathUtils.lerp(leftBackRef.current.rotation.x,   0, lr));
      rightBackRef.current  && (rightBackRef.current.rotation.x  = THREE.MathUtils.lerp(rightBackRef.current.rotation.x,  0, lr));
      bodyBobRef.current    && (bodyBobRef.current.scale.y        = 1 + Math.sin(t * 1.5) * 0.02);
    }

    // ── tail wag ───────────────────────────────────────
    tailSegARef.current && (tailSegARef.current.rotation.z = Math.sin(t * 2.8) * 0.7);
    tailSegBRef.current && (tailSegBRef.current.rotation.z = Math.sin(t * 2.8 + 0.7) * 0.55);
    tailTipRef.current  && (tailTipRef.current.rotation.z  = Math.sin(t * 2.8 + 1.3) * 0.4);

    // ── sword + attack animation ───────────────────────
    if (swordRef.current) {
      if (isAttacking.current && atkPhase.current === 0) {
        atkPhase.current = 1; atkTimer.current = 0;
        isAttacking.current = false;
      }
      if (atkPhase.current === 1) {
        atkTimer.current += delta;
        const p = Math.min(atkTimer.current / 0.12, 1);
        // Slash forward: blade sweeps from up to down
        swordRef.current.rotation.x = THREE.MathUtils.lerp(-0.3, 1.8, p);
        swordRef.current.rotation.z = THREE.MathUtils.lerp(-1.5, -0.6, p);
        if (p >= 1) { atkPhase.current = 2; atkTimer.current = 0; }
      } else if (atkPhase.current === 2) {
        atkTimer.current += delta;
        const p = Math.min(atkTimer.current / 0.25, 1);
        swordRef.current.rotation.x = THREE.MathUtils.lerp(1.8, -0.3, p);
        swordRef.current.rotation.z = THREE.MathUtils.lerp(-0.6, -1.5, p);
        if (p >= 1) atkPhase.current = 0;
      } else {
        // Idle: blade points forward-up (ready stance)
        const target = moving ? -1.2 : -1.5;
        swordRef.current.rotation.x = THREE.MathUtils.lerp(swordRef.current.rotation.x, -0.3, 0.08);
        swordRef.current.rotation.z = THREE.MathUtils.lerp(swordRef.current.rotation.z, target, 0.08);
      }
    }
  });

  // ── pixel-art calico palette ─────────────────────────
  const W   = "#f5f0e8";  // off-white base
  const OR  = "#c85810";  // calico orange
  const BL  = "#1c1c1c";  // near-black
  const PK  = "#f0a0a8";  // inner ear / cheek pink
  const NY  = "#f0c840";  // amber iris
  const WD  = "#7a4820";  // wood dark
  const WL  = "#c09040";  // wood light

  return (
    <group ref={bodyBobRef}>

      {/* ════════════════════════════════════════════════
          BODY — fat round pixel-art cat body
      ════════════════════════════════════════════════ */}

      {/* Main body — very wide and round */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.0, 0.85, 0.88]} />
        <meshStandardMaterial color={W} roughness={0.85} />
      </mesh>

      {/* Orange right shoulder/chest patch */}
      <mesh position={[0.38, 0.52, 0.3]} castShadow>
        <boxGeometry args={[0.3, 0.56, 0.3]} />
        <meshStandardMaterial color={OR} roughness={0.85} />
      </mesh>
      <mesh position={[0.28, 0.72, 0.08]} castShadow>
        <boxGeometry args={[0.36, 0.22, 0.68]} />
        <meshStandardMaterial color={OR} roughness={0.85} />
      </mesh>

      {/* Black left body patch (large — matching pixel art) */}
      <mesh position={[-0.34, 0.38, 0.08]} castShadow>
        <boxGeometry args={[0.34, 0.62, 0.6]} />
        <meshStandardMaterial color={BL} roughness={0.85} />
      </mesh>
      {/* Black chest blob */}
      <mesh position={[-0.06, 0.25, 0.42]} castShadow>
        <boxGeometry args={[0.48, 0.36, 0.1]} />
        <meshStandardMaterial color={BL} roughness={0.85} />
      </mesh>
      {/* White belly strip */}
      <mesh position={[0.12, 0.24, 0.44]}>
        <boxGeometry args={[0.3, 0.28, 0.04]} />
        <meshStandardMaterial color="#ffffff" roughness={0.9} />
      </mesh>

      {/* ════════════════════════════════════════════════
          HEAD — slightly smaller than body, pixel-art proportions
      ════════════════════════════════════════════════ */}
      <group ref={headRef} position={[0, 1.04, 0.28]}>

        {/* Skull */}
        <mesh castShadow>
          <boxGeometry args={[0.72, 0.64, 0.66]} />
          <meshStandardMaterial color={W} roughness={0.85} />
        </mesh>

        {/* Orange right face patch */}
        <mesh position={[0.26, 0.08, 0.26]}>
          <boxGeometry args={[0.22, 0.44, 0.18]} />
          <meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        <mesh position={[0.2, 0.24, 0.08]}>
          <boxGeometry args={[0.3, 0.18, 0.54]} />
          <meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>

        {/* Black left face / forehead patch */}
        <mesh position={[-0.24, 0.16, 0.2]}>
          <boxGeometry args={[0.24, 0.36, 0.3]} />
          <meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>
        <mesh position={[-0.18, 0.26, 0.04]}>
          <boxGeometry args={[0.3, 0.14, 0.5]} />
          <meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>

        {/* ── EARS ── small and close-set like pixel art */}
        {/* Left ear — black */}
        <mesh position={[-0.24, 0.46, 0.02]} castShadow>
          <boxGeometry args={[0.2, 0.22, 0.14]} />
          <meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>
        {/* Left ear inner */}
        <mesh position={[-0.24, 0.47, 0.06]}>
          <boxGeometry args={[0.1, 0.12, 0.07]} />
          <meshStandardMaterial color={PK} roughness={0.9} />
        </mesh>
        {/* Right ear — orange */}
        <mesh position={[0.24, 0.46, 0.02]} castShadow>
          <boxGeometry args={[0.2, 0.22, 0.14]} />
          <meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        <mesh position={[0.24, 0.47, 0.06]}>
          <boxGeometry args={[0.1, 0.12, 0.07]} />
          <meshStandardMaterial color={PK} roughness={0.9} />
        </mesh>

        {/* ── EYES ── big round pixel eyes */}
        <group ref={leftEyeRef} position={[-0.19, 0.08, 0.34]}>
          <mesh><boxGeometry args={[0.18, 0.18, 0.03]} /><meshStandardMaterial color="#ffffff" /></mesh>
          <mesh position={[0, 0, 0.02]}><boxGeometry args={[0.14, 0.14, 0.03]} /><meshStandardMaterial color={NY} emissive={NY} emissiveIntensity={0.5} /></mesh>
          <mesh position={[0.02, 0, 0.04]}><boxGeometry args={[0.07, 0.12, 0.03]} /><meshStandardMaterial color="#080808" /></mesh>
          <mesh position={[0.05, 0.055, 0.065]}><boxGeometry args={[0.034, 0.034, 0.016]} /><meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={1} /></mesh>
          <mesh position={[0.05, -0.03, 0.065]}><boxGeometry args={[0.018, 0.018, 0.016]} /><meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={1} /></mesh>
        </group>
        <group ref={rightEyeRef} position={[0.19, 0.08, 0.34]}>
          <mesh><boxGeometry args={[0.18, 0.18, 0.03]} /><meshStandardMaterial color="#ffffff" /></mesh>
          <mesh position={[0, 0, 0.02]}><boxGeometry args={[0.14, 0.14, 0.03]} /><meshStandardMaterial color={NY} emissive={NY} emissiveIntensity={0.5} /></mesh>
          <mesh position={[-0.02, 0, 0.04]}><boxGeometry args={[0.07, 0.12, 0.03]} /><meshStandardMaterial color="#080808" /></mesh>
          <mesh position={[0.05, 0.055, 0.065]}><boxGeometry args={[0.034, 0.034, 0.016]} /><meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={1} /></mesh>
          <mesh position={[0.05, -0.03, 0.065]}><boxGeometry args={[0.018, 0.018, 0.016]} /><meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={1} /></mesh>
        </group>

        {/* Nose */}
        <mesh position={[0, -0.07, 0.34]}>
          <boxGeometry args={[0.07, 0.045, 0.03]} />
          <meshStandardMaterial color="#ff6080" emissive="#ff1050" emissiveIntensity={0.25} />
        </mesh>
        {/* Smile */}
        <mesh position={[-0.04, -0.14, 0.34]} rotation={[0, 0, 0.4]}>
          <boxGeometry args={[0.065, 0.016, 0.014]} /><meshStandardMaterial color="#bb3355" />
        </mesh>
        <mesh position={[0.04, -0.14, 0.34]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.065, 0.016, 0.014]} /><meshStandardMaterial color="#bb3355" />
        </mesh>
        {/* Blush */}
        <mesh position={[-0.32, -0.06, 0.32]}><boxGeometry args={[0.14, 0.07, 0.02]} /><meshStandardMaterial color="#ffaaaa" transparent opacity={0.45} /></mesh>
        <mesh position={[0.32, -0.06, 0.32]}><boxGeometry args={[0.14, 0.07, 0.02]} /><meshStandardMaterial color="#ffaaaa" transparent opacity={0.45} /></mesh>
        {/* Whiskers */}
        {([-0.08, -0.13] as number[]).map((y, i) => (
          <group key={i}>
            <mesh position={[-0.34, y, 0.34]} rotation={[0, 0, i ? -0.05 : 0.08]}><boxGeometry args={[0.24, 0.006, 0.005]} /><meshStandardMaterial color="#ccccaa" /></mesh>
            <mesh position={[0.34, y, 0.34]} rotation={[0, 0, i ? 0.05 : -0.08]}><boxGeometry args={[0.24, 0.006, 0.005]} /><meshStandardMaterial color="#ccccaa" /></mesh>
          </group>
        ))}
      </group>

      {/* ════════════════════════════════════════════════
          LEGS — stubby pixel-art style
      ════════════════════════════════════════════════ */}
      {/* Left front — orange (matching pixel art right arm) */}
      <group ref={leftFrontRef} position={[-0.34, 0.15, 0.36]}>
        <mesh position={[0, -0.13, 0]} castShadow><boxGeometry args={[0.26, 0.24, 0.26]} /><meshStandardMaterial color={W} roughness={0.85} /></mesh>
        <mesh position={[0, -0.27, 0.03]}><boxGeometry args={[0.26, 0.08, 0.3]} /><meshStandardMaterial color={W} roughness={0.9} /></mesh>
      </group>
      {/* Right front — calico orange */}
      <group ref={rightFrontRef} position={[0.34, 0.15, 0.36]}>
        <mesh position={[0, -0.13, 0]} castShadow><boxGeometry args={[0.26, 0.24, 0.26]} /><meshStandardMaterial color={OR} roughness={0.85} /></mesh>
        <mesh position={[0, -0.27, 0.03]}><boxGeometry args={[0.26, 0.08, 0.3]} /><meshStandardMaterial color={OR} roughness={0.9} /></mesh>
      </group>
      {/* Left back — black */}
      <group ref={leftBackRef} position={[-0.36, 0.12, -0.3]}>
        <mesh position={[0, -0.14, 0]} castShadow><boxGeometry args={[0.28, 0.26, 0.26]} /><meshStandardMaterial color={BL} roughness={0.85} /></mesh>
        <mesh position={[0, -0.28, 0.03]}><boxGeometry args={[0.28, 0.08, 0.3]} /><meshStandardMaterial color={BL} roughness={0.9} /></mesh>
      </group>
      {/* Right back — white */}
      <group ref={rightBackRef} position={[0.36, 0.12, -0.3]}>
        <mesh position={[0, -0.14, 0]} castShadow><boxGeometry args={[0.28, 0.26, 0.26]} /><meshStandardMaterial color={W} roughness={0.85} /></mesh>
        <mesh position={[0, -0.28, 0.03]}><boxGeometry args={[0.28, 0.08, 0.3]} /><meshStandardMaterial color={W} roughness={0.9} /></mesh>
      </group>

      {/* ════════════════════════════════════════════════
          TAIL — thick 3-segment tail like pixel art
          (orange-black-orange-white stripes)
      ════════════════════════════════════════════════ */}
      <group position={[0.44, 0.48, -0.46]}>
        <group ref={tailSegARef}>
          {/* Base segment */}
          <mesh position={[0.08, 0.04, -0.15]} rotation={[0.3, -0.4, 0.3]} castShadow>
            <boxGeometry args={[0.18, 0.18, 0.32]} />
            <meshStandardMaterial color={OR} roughness={0.85} />
          </mesh>
          <group ref={tailSegBRef} position={[0.18, 0.1, -0.32]}>
            <mesh position={[0.08, 0.08, -0.14]} rotation={[0.2, -0.5, 0.3]} castShadow>
              <boxGeometry args={[0.16, 0.16, 0.28]} />
              <meshStandardMaterial color={BL} roughness={0.85} />
            </mesh>
            <group ref={tailTipRef} position={[0.14, 0.14, -0.28]}>
              <mesh position={[0.06, 0.06, -0.1]} castShadow>
                <boxGeometry args={[0.14, 0.14, 0.2]} />
                <meshStandardMaterial color={W} roughness={0.85} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* ════════════════════════════════════════════════
          WOODEN SWORD — pointing forward-up (ready stance)
          blade along Y, tilted back so tip faces forward
      ════════════════════════════════════════════════ */}
      <group
        ref={swordRef}
        position={[0.56, 0.35, 0.36]}
        rotation={[-0.3, 0.15, -1.5]}
      >
        {/* Pommel */}
        <mesh position={[0, -0.44, 0]} castShadow><boxGeometry args={[0.12, 0.1, 0.1]} /><meshStandardMaterial color={WD} roughness={0.9} /></mesh>
        {/* Grip */}
        <mesh position={[0, -0.26, 0]} castShadow><boxGeometry args={[0.075, 0.32, 0.075]} /><meshStandardMaterial color={WD} roughness={0.9} /></mesh>
        {/* Grip wrap */}
        {[-0.32, -0.22, -0.12].map((y, i) => (
          <mesh key={i} position={[0, y, 0]}>
            <boxGeometry args={[0.082, 0.04, 0.082]} />
            <meshStandardMaterial color="#4a2a10" roughness={0.9} />
          </mesh>
        ))}
        {/* Guard */}
        <mesh position={[0, -0.07, 0]} castShadow><boxGeometry args={[0.34, 0.06, 0.06]} /><meshStandardMaterial color={WD} roughness={0.85} /></mesh>
        <mesh position={[0, -0.07, 0]}><boxGeometry args={[0.06, 0.06, 0.34]} /><meshStandardMaterial color={WD} roughness={0.85} /></mesh>
        {/* Blade */}
        <mesh position={[0, 0.42, 0]} castShadow><boxGeometry args={[0.068, 0.82, 0.034]} /><meshStandardMaterial color={WL} roughness={0.68} /></mesh>
        {/* Edge highlight */}
        <mesh position={[0.032, 0.42, 0]}><boxGeometry args={[0.01, 0.76, 0.028]} /><meshStandardMaterial color="#e8c870" roughness={0.4} metalness={0.18} /></mesh>
        {/* Tip */}
        <mesh position={[0, 0.88, 0]} castShadow><boxGeometry args={[0.048, 0.1, 0.028]} /><meshStandardMaterial color={WL} roughness={0.65} /></mesh>
      </group>

    </group>
  );
}
