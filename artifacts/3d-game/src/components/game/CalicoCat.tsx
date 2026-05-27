import { useRef, MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  isMoving: MutableRefObject<boolean>;
}

export default function CalicoCat({ isMoving }: Props) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyBobRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const tailGroupRef = useRef<THREE.Group>(null);

  const leftFrontLegRef = useRef<THREE.Mesh>(null);
  const rightFrontLegRef = useRef<THREE.Mesh>(null);
  const leftBackLegRef = useRef<THREE.Mesh>(null);
  const rightBackLegRef = useRef<THREE.Mesh>(null);

  const swordRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const moving = isMoving.current;

    if (moving) {
      const ws = 9;
      const sw = 0.35;
      if (leftFrontLegRef.current) leftFrontLegRef.current.rotation.x = Math.sin(t * ws) * sw;
      if (rightFrontLegRef.current) rightFrontLegRef.current.rotation.x = Math.sin(t * ws + Math.PI) * sw;
      if (leftBackLegRef.current) leftBackLegRef.current.rotation.x = Math.sin(t * ws + Math.PI) * sw;
      if (rightBackLegRef.current) rightBackLegRef.current.rotation.x = Math.sin(t * ws) * sw;

      if (bodyBobRef.current) {
        bodyBobRef.current.position.y = Math.abs(Math.sin(t * ws * 0.5)) * 0.05;
      }
      // Sword swing with walking
      if (swordRef.current) {
        swordRef.current.rotation.z = -0.9 + Math.sin(t * ws) * 0.25;
      }
    } else {
      // Idle — legs rest
      if (leftFrontLegRef.current) leftFrontLegRef.current.rotation.x = THREE.MathUtils.lerp(leftFrontLegRef.current.rotation.x, 0, 0.1);
      if (rightFrontLegRef.current) rightFrontLegRef.current.rotation.x = THREE.MathUtils.lerp(rightFrontLegRef.current.rotation.x, 0, 0.1);
      if (leftBackLegRef.current) leftBackLegRef.current.rotation.x = THREE.MathUtils.lerp(leftBackLegRef.current.rotation.x, 0, 0.1);
      if (rightBackLegRef.current) rightBackLegRef.current.rotation.x = THREE.MathUtils.lerp(rightBackLegRef.current.rotation.x, 0, 0.1);
      // Idle breathing
      if (bodyBobRef.current) {
        bodyBobRef.current.scale.y = 1 + Math.sin(t * 1.6) * 0.025;
      }
      // Sword idle rest
      if (swordRef.current) {
        swordRef.current.rotation.z = THREE.MathUtils.lerp(swordRef.current.rotation.z, -0.5, 0.08);
      }
    }

    // Tail always sways
    if (tailGroupRef.current) {
      tailGroupRef.current.rotation.z = Math.sin(t * 2.2) * 0.55;
    }

    // Head idle gentle look
    if (headRef.current && !moving) {
      headRef.current.rotation.y = Math.sin(t * 0.6) * 0.07;
    }
  });

  // ─── Calico colors ────────────────────────────────────────────────────────
  const white = "#f7f5f0";
  const orange = "#c85c10";
  const black = "#141414";
  const pinkInner = "#ffb0b0";
  const noseColor = "#ff7090";
  const eyeColor = "#d4a820";
  const eyePupil = "#0a0a0a";
  const woodDark = "#6b3f1a";
  const woodLight = "#a0622a";

  return (
    <group ref={rootRef}>
      <group ref={bodyBobRef}>

        {/* ═══════════════════════════════════════
            BODY — chunky rounded box
        ═══════════════════════════════════════ */}
        {/* Main white body block */}
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[0.72, 0.62, 0.84]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>
        {/* Rounded corners feel — slight sphere overlay */}
        <mesh position={[0, 0.42, 0]} castShadow>
          <sphereGeometry args={[0.43, 14, 14]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>

        {/* ORANGE big patch — right front shoulder */}
        <mesh position={[0.28, 0.52, 0.35]} castShadow>
          <sphereGeometry args={[0.28, 12, 12]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>
        {/* Orange patch on top back */}
        <mesh position={[0.1, 0.68, -0.2]} castShadow>
          <sphereGeometry args={[0.2, 10, 10]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>

        {/* BLACK patch — left side + back */}
        <mesh position={[-0.3, 0.46, -0.1]} castShadow>
          <sphereGeometry args={[0.24, 12, 12]} />
          <meshStandardMaterial color={black} roughness={0.85} />
        </mesh>
        {/* Black spot lower left */}
        <mesh position={[-0.18, 0.2, 0.28]}>
          <sphereGeometry args={[0.13, 10, 10]} />
          <meshStandardMaterial color={black} roughness={0.85} />
        </mesh>

        {/* White belly / front */}
        <mesh position={[0, 0.3, 0.36]}>
          <sphereGeometry args={[0.26, 12, 12]} />
          <meshStandardMaterial color="#ffffff" roughness={0.9} />
        </mesh>

        {/* ═══════════════════════════════════════
            HEAD — big, boxy and round = pachón
        ═══════════════════════════════════════ */}
        <group ref={headRef} position={[0, 0.9, 0.3]}>
          {/* Main white head */}
          <mesh castShadow>
            <boxGeometry args={[0.62, 0.56, 0.56]} />
            <meshStandardMaterial color={white} roughness={0.85} />
          </mesh>
          <mesh castShadow>
            <sphereGeometry args={[0.34, 14, 14]} />
            <meshStandardMaterial color={white} roughness={0.85} />
          </mesh>

          {/* Orange patch right side of face */}
          <mesh position={[0.22, 0.06, 0.22]}>
            <sphereGeometry args={[0.18, 10, 10]} />
            <meshStandardMaterial color={orange} roughness={0.85} />
          </mesh>
          {/* Orange on top of head right */}
          <mesh position={[0.18, 0.3, 0.05]}>
            <sphereGeometry args={[0.14, 10, 10]} />
            <meshStandardMaterial color={orange} roughness={0.85} />
          </mesh>

          {/* Black patch left side of face */}
          <mesh position={[-0.2, 0.08, 0.2]}>
            <sphereGeometry args={[0.14, 10, 10]} />
            <meshStandardMaterial color={black} roughness={0.85} />
          </mesh>
          {/* Black on top of head left */}
          <mesh position={[-0.15, 0.28, 0]}>
            <sphereGeometry args={[0.12, 10, 10]} />
            <meshStandardMaterial color={black} roughness={0.85} />
          </mesh>

          {/* ── LEFT EAR ── */}
          <mesh position={[-0.22, 0.42, 0.02]} rotation={[0, 0, -0.28]} castShadow>
            <coneGeometry args={[0.1, 0.22, 8]} />
            <meshStandardMaterial color={white} roughness={0.85} />
          </mesh>
          <mesh position={[-0.215, 0.42, 0.03]} rotation={[0, 0, -0.28]}>
            <coneGeometry args={[0.065, 0.15, 8]} />
            <meshStandardMaterial color={pinkInner} roughness={0.9} />
          </mesh>

          {/* ── RIGHT EAR ── orange */}
          <mesh position={[0.22, 0.42, 0.02]} rotation={[0, 0, 0.28]} castShadow>
            <coneGeometry args={[0.1, 0.22, 8]} />
            <meshStandardMaterial color={orange} roughness={0.85} />
          </mesh>
          <mesh position={[0.215, 0.42, 0.03]} rotation={[0, 0, 0.28]}>
            <coneGeometry args={[0.065, 0.15, 8]} />
            <meshStandardMaterial color={pinkInner} roughness={0.9} />
          </mesh>

          {/* ── EYES ── */}
          {/* Left eye white */}
          <mesh position={[-0.12, 0.06, 0.33]}>
            <sphereGeometry args={[0.07, 10, 10]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          {/* Left iris */}
          <mesh position={[-0.12, 0.06, 0.36]}>
            <sphereGeometry args={[0.052, 10, 10]} />
            <meshStandardMaterial color={eyeColor} emissive={eyeColor} emissiveIntensity={0.35} />
          </mesh>
          {/* Left pupil */}
          <mesh position={[-0.12, 0.06, 0.395]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color={eyePupil} />
          </mesh>
          {/* Left eye shine */}
          <mesh position={[-0.1, 0.09, 0.41]}>
            <sphereGeometry args={[0.012, 6, 6]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
          </mesh>

          {/* Right eye white */}
          <mesh position={[0.12, 0.06, 0.33]}>
            <sphereGeometry args={[0.07, 10, 10]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          {/* Right iris */}
          <mesh position={[0.12, 0.06, 0.36]}>
            <sphereGeometry args={[0.052, 10, 10]} />
            <meshStandardMaterial color={eyeColor} emissive={eyeColor} emissiveIntensity={0.35} />
          </mesh>
          {/* Right pupil */}
          <mesh position={[0.12, 0.06, 0.395]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color={eyePupil} />
          </mesh>
          {/* Right eye shine */}
          <mesh position={[0.14, 0.09, 0.41]}>
            <sphereGeometry args={[0.012, 6, 6]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
          </mesh>

          {/* ── NOSE ── */}
          <mesh position={[0, -0.04, 0.36]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color={noseColor} />
          </mesh>

          {/* ── CHEEKS (chubby) ── */}
          <mesh position={[-0.26, -0.04, 0.27]}>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial color="#f0d0c0" roughness={0.9} transparent opacity={0.5} />
          </mesh>
          <mesh position={[0.26, -0.04, 0.27]}>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial color="#f0d0c0" roughness={0.9} transparent opacity={0.5} />
          </mesh>

          {/* ── WHISKERS ── */}
          {[-0.06, -0.1].map((y, i) => (
            <group key={i}>
              <mesh position={[-0.18, y, 0.34]} rotation={[0, 0, 0.08 * (i % 2 === 0 ? 1 : -1)]}>
                <boxGeometry args={[0.18, 0.004, 0.004]} />
                <meshStandardMaterial color="#ddddcc" />
              </mesh>
              <mesh position={[0.18, y, 0.34]} rotation={[0, 0, -0.08 * (i % 2 === 0 ? 1 : -1)]}>
                <boxGeometry args={[0.18, 0.004, 0.004]} />
                <meshStandardMaterial color="#ddddcc" />
              </mesh>
            </group>
          ))}
        </group>

        {/* ═══════════════════════════════════════
            LEGS — stubby & chubby
        ═══════════════════════════════════════ */}
        {/* Left Front */}
        <mesh ref={leftFrontLegRef} position={[-0.26, 0.06, 0.3]} castShadow>
          <capsuleGeometry args={[0.1, 0.26, 6, 8]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>
        {/* Right Front — sword arm, offset slightly */}
        <mesh ref={rightFrontLegRef} position={[0.26, 0.1, 0.3]} castShadow>
          <capsuleGeometry args={[0.1, 0.28, 6, 8]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>
        {/* Left Back */}
        <mesh ref={leftBackLegRef} position={[-0.28, 0.04, -0.28]} castShadow>
          <capsuleGeometry args={[0.11, 0.28, 6, 8]} />
          <meshStandardMaterial color={black} roughness={0.85} />
        </mesh>
        {/* Right Back */}
        <mesh ref={rightBackLegRef} position={[0.28, 0.04, -0.28]} castShadow>
          <capsuleGeometry args={[0.11, 0.28, 6, 8]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>

        {/* Paw pads */}
        {[
          [-0.26, -0.1, 0.3],
          [0.26, -0.1, 0.3],
          [-0.28, -0.1, -0.28],
          [0.28, -0.1, -0.28],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]}>
            <sphereGeometry args={[0.075, 8, 8]} />
            <meshStandardMaterial color="#f0c0b0" roughness={0.9} />
          </mesh>
        ))}

        {/* ═══════════════════════════════════════
            TAIL
        ═══════════════════════════════════════ */}
        <group ref={tailGroupRef} position={[0, 0.45, -0.45]}>
          {/* Tail base */}
          <mesh rotation={[-0.5, 0, 0]} castShadow>
            <capsuleGeometry args={[0.06, 0.55, 6, 8]} />
            <meshStandardMaterial color={white} roughness={0.85} />
          </mesh>
          {/* Tail black ring */}
          <mesh position={[0, -0.12, -0.22]} rotation={[-0.5, 0, 0]}>
            <torusGeometry args={[0.065, 0.025, 8, 12]} />
            <meshStandardMaterial color={black} roughness={0.85} />
          </mesh>
          {/* Tail tip orange */}
          <mesh position={[0, -0.1, -0.46]}>
            <sphereGeometry args={[0.075, 8, 8]} />
            <meshStandardMaterial color={orange} roughness={0.85} />
          </mesh>
        </group>

        {/* ═══════════════════════════════════════
            WOODEN SWORD — held in right paw
        ═══════════════════════════════════════ */}
        <group
          ref={swordRef}
          position={[0.38, 0.32, 0.26]}
          rotation={[0.3, 0.1, -0.9]}
        >
          {/* Handle / grip */}
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[0.033, 0.038, 0.32, 8]} />
            <meshStandardMaterial color={woodDark} roughness={0.9} />
          </mesh>
          {/* Guard / crosspiece */}
          <mesh position={[0, -0.06, 0]} castShadow>
            <boxGeometry args={[0.22, 0.045, 0.045]} />
            <meshStandardMaterial color={woodDark} roughness={0.85} />
          </mesh>
          {/* Blade */}
          <mesh position={[0, 0.32, 0]} castShadow>
            <boxGeometry args={[0.055, 0.72, 0.028]} />
            <meshStandardMaterial color={woodLight} roughness={0.75} />
          </mesh>
          {/* Blade edge highlight */}
          <mesh position={[0.025, 0.32, 0]}>
            <boxGeometry args={[0.006, 0.68, 0.022]} />
            <meshStandardMaterial color="#d4a060" roughness={0.5} metalness={0.1} />
          </mesh>
          {/* Pommel */}
          <mesh position={[0, -0.38, 0]} castShadow>
            <sphereGeometry args={[0.055, 8, 8]} />
            <meshStandardMaterial color={woodDark} roughness={0.9} />
          </mesh>
        </group>

      </group>
    </group>
  );
}
