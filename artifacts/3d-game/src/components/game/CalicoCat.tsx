import { useRef, MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  isMoving: MutableRefObject<boolean>;
}

export default function CalicoCat({ isMoving }: Props) {
  const bodyBobRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Group>(null);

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
      const sw = 0.4;
      if (leftFrontLegRef.current) leftFrontLegRef.current.rotation.x = Math.sin(t * ws) * sw;
      if (rightFrontLegRef.current) rightFrontLegRef.current.rotation.x = Math.sin(t * ws + Math.PI) * sw;
      if (leftBackLegRef.current) leftBackLegRef.current.rotation.x = Math.sin(t * ws + Math.PI) * sw;
      if (rightBackLegRef.current) rightBackLegRef.current.rotation.x = Math.sin(t * ws) * sw;
      if (bodyBobRef.current) {
        bodyBobRef.current.position.y = Math.abs(Math.sin(t * ws * 0.5)) * 0.05;
      }
      if (swordRef.current) {
        swordRef.current.rotation.z = -1.0 + Math.sin(t * ws) * 0.3;
      }
    } else {
      if (leftFrontLegRef.current) leftFrontLegRef.current.rotation.x = THREE.MathUtils.lerp(leftFrontLegRef.current.rotation.x, 0, 0.12);
      if (rightFrontLegRef.current) rightFrontLegRef.current.rotation.x = THREE.MathUtils.lerp(rightFrontLegRef.current.rotation.x, 0, 0.12);
      if (leftBackLegRef.current) leftBackLegRef.current.rotation.x = THREE.MathUtils.lerp(leftBackLegRef.current.rotation.x, 0, 0.12);
      if (rightBackLegRef.current) rightBackLegRef.current.rotation.x = THREE.MathUtils.lerp(rightBackLegRef.current.rotation.x, 0, 0.12);
      if (bodyBobRef.current) {
        bodyBobRef.current.scale.y = 1 + Math.sin(t * 1.6) * 0.022;
      }
      if (swordRef.current) {
        swordRef.current.rotation.z = THREE.MathUtils.lerp(swordRef.current.rotation.z, -0.55, 0.08);
      }
    }

    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(t * 2.2) * 0.5;
    }
    if (headRef.current && !moving) {
      headRef.current.rotation.y = Math.sin(t * 0.6) * 0.07;
    }
  });

  const white  = "#f7f5f0";
  const orange = "#c85c10";
  const black  = "#141414";
  const pink   = "#ffb0b0";
  const eyeAmber = "#d4a820";
  const woodD  = "#6b3f1a";
  const woodL  = "#a0622a";

  return (
    <group ref={bodyBobRef}>

      {/* ── BODY (main white block) ── */}
      <mesh position={[0, 0.44, 0]} castShadow>
        <boxGeometry args={[0.76, 0.6, 0.88]} />
        <meshStandardMaterial color={white} roughness={0.85} />
      </mesh>

      {/* Orange shoulder / right-front patch */}
      <mesh position={[0.27, 0.54, 0.3]} castShadow>
        <boxGeometry args={[0.34, 0.36, 0.44]} />
        <meshStandardMaterial color={orange} roughness={0.85} />
      </mesh>

      {/* Orange back-top patch */}
      <mesh position={[0.14, 0.7, -0.2]} castShadow>
        <boxGeometry args={[0.28, 0.16, 0.34]} />
        <meshStandardMaterial color={orange} roughness={0.85} />
      </mesh>

      {/* Black left-side patch */}
      <mesh position={[-0.3, 0.44, -0.05]} castShadow>
        <boxGeometry args={[0.28, 0.42, 0.52]} />
        <meshStandardMaterial color={black} roughness={0.85} />
      </mesh>

      {/* Black belly spot */}
      <mesh position={[-0.16, 0.22, 0.3]} castShadow>
        <boxGeometry args={[0.18, 0.14, 0.18]} />
        <meshStandardMaterial color={black} roughness={0.85} />
      </mesh>

      {/* White belly front */}
      <mesh position={[0, 0.3, 0.44]}>
        <boxGeometry args={[0.32, 0.3, 0.04]} />
        <meshStandardMaterial color="#ffffff" roughness={0.9} />
      </mesh>

      {/* ── HEAD ── big boxy */}
      <group ref={headRef} position={[0, 0.96, 0.28]}>
        {/* Main head block */}
        <mesh castShadow>
          <boxGeometry args={[0.68, 0.6, 0.64]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>

        {/* Orange face patch right */}
        <mesh position={[0.22, 0.06, 0.2]}>
          <boxGeometry args={[0.28, 0.32, 0.28]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>

        {/* Orange forehead patch */}
        <mesh position={[0.2, 0.24, 0.08]}>
          <boxGeometry args={[0.22, 0.14, 0.36]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>

        {/* Black face patch left */}
        <mesh position={[-0.2, 0.07, 0.18]}>
          <boxGeometry args={[0.24, 0.28, 0.24]} />
          <meshStandardMaterial color={black} roughness={0.85} />
        </mesh>

        {/* Black forehead patch */}
        <mesh position={[-0.16, 0.24, 0.06]}>
          <boxGeometry args={[0.2, 0.12, 0.36]} />
          <meshStandardMaterial color={black} roughness={0.85} />
        </mesh>

        {/* ── LEFT EAR ── white, angled box */}
        <mesh position={[-0.24, 0.42, 0]} rotation={[0, 0, -0.3]} castShadow>
          <boxGeometry args={[0.14, 0.22, 0.12]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>
        {/* left inner ear */}
        <mesh position={[-0.235, 0.42, 0.02]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.08, 0.14, 0.06]} />
          <meshStandardMaterial color={pink} roughness={0.9} />
        </mesh>

        {/* ── RIGHT EAR ── orange */}
        <mesh position={[0.24, 0.42, 0]} rotation={[0, 0, 0.3]} castShadow>
          <boxGeometry args={[0.14, 0.22, 0.12]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>
        <mesh position={[0.235, 0.42, 0.02]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.08, 0.14, 0.06]} />
          <meshStandardMaterial color={pink} roughness={0.9} />
        </mesh>

        {/* ── EYES ── pure boxes */}
        {/* left */}
        <mesh position={[-0.17, 0.07, 0.33]}>
          <boxGeometry args={[0.1, 0.1, 0.04]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[-0.17, 0.07, 0.355]}>
          <boxGeometry args={[0.074, 0.074, 0.04]} />
          <meshStandardMaterial color={eyeAmber} emissive={eyeAmber} emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[-0.17, 0.07, 0.378]}>
          <boxGeometry args={[0.042, 0.056, 0.04]} />
          <meshStandardMaterial color="#0a0a0a" />
        </mesh>
        <mesh position={[-0.145, 0.094, 0.392]}>
          <boxGeometry args={[0.018, 0.018, 0.01]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
        </mesh>

        {/* right */}
        <mesh position={[0.17, 0.07, 0.33]}>
          <boxGeometry args={[0.1, 0.1, 0.04]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.17, 0.07, 0.355]}>
          <boxGeometry args={[0.074, 0.074, 0.04]} />
          <meshStandardMaterial color={eyeAmber} emissive={eyeAmber} emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0.17, 0.07, 0.378]}>
          <boxGeometry args={[0.042, 0.056, 0.04]} />
          <meshStandardMaterial color="#0a0a0a" />
        </mesh>
        <mesh position={[0.195, 0.094, 0.392]}>
          <boxGeometry args={[0.018, 0.018, 0.01]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
        </mesh>

        {/* ── NOSE ── small box */}
        <mesh position={[0, -0.05, 0.33]}>
          <boxGeometry args={[0.05, 0.03, 0.04]} />
          <meshStandardMaterial color="#ff7090" />
        </mesh>

        {/* ── WHISKERS ── flat boxes */}
        <mesh position={[-0.24, -0.04, 0.33]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.2, 0.005, 0.005]} />
          <meshStandardMaterial color="#ddddcc" />
        </mesh>
        <mesh position={[-0.24, -0.08, 0.33]} rotation={[0, 0, -0.08]}>
          <boxGeometry args={[0.2, 0.005, 0.005]} />
          <meshStandardMaterial color="#ddddcc" />
        </mesh>
        <mesh position={[0.24, -0.04, 0.33]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.2, 0.005, 0.005]} />
          <meshStandardMaterial color="#ddddcc" />
        </mesh>
        <mesh position={[0.24, -0.08, 0.33]} rotation={[0, 0, 0.08]}>
          <boxGeometry args={[0.2, 0.005, 0.005]} />
          <meshStandardMaterial color="#ddddcc" />
        </mesh>
      </group>

      {/* ── FRONT LEGS ── stubby boxes */}
      <mesh ref={leftFrontLegRef} position={[-0.26, 0.07, 0.32]} castShadow>
        <boxGeometry args={[0.2, 0.32, 0.2]} />
        <meshStandardMaterial color={orange} roughness={0.85} />
      </mesh>
      <mesh ref={rightFrontLegRef} position={[0.26, 0.09, 0.32]} castShadow>
        <boxGeometry args={[0.2, 0.32, 0.2]} />
        <meshStandardMaterial color={white} roughness={0.85} />
      </mesh>

      {/* ── BACK LEGS ── */}
      <mesh ref={leftBackLegRef} position={[-0.28, 0.06, -0.3]} castShadow>
        <boxGeometry args={[0.22, 0.34, 0.22]} />
        <meshStandardMaterial color={black} roughness={0.85} />
      </mesh>
      <mesh ref={rightBackLegRef} position={[0.28, 0.06, -0.3]} castShadow>
        <boxGeometry args={[0.22, 0.34, 0.22]} />
        <meshStandardMaterial color={white} roughness={0.85} />
      </mesh>

      {/* ── TAIL ── segmented boxes */}
      <group ref={tailRef} position={[0, 0.48, -0.46]}>
        <mesh position={[0, 0, 0]} rotation={[-0.45, 0, 0]} castShadow>
          <boxGeometry args={[0.1, 0.28, 0.1]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.1, -0.28]} rotation={[-0.8, 0, 0]} castShadow>
          <boxGeometry args={[0.09, 0.24, 0.09]} />
          <meshStandardMaterial color={black} roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.08, -0.52]} rotation={[-1.0, 0, 0]} castShadow>
          <boxGeometry args={[0.09, 0.22, 0.09]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>
      </group>

      {/* ── WOODEN SWORD ── all boxes */}
      <group ref={swordRef} position={[0.44, 0.34, 0.28]} rotation={[0.3, 0.1, -0.9]}>
        {/* Handle */}
        <mesh position={[0, -0.22, 0]} castShadow>
          <boxGeometry args={[0.065, 0.3, 0.065]} />
          <meshStandardMaterial color={woodD} roughness={0.9} />
        </mesh>
        {/* Guard */}
        <mesh position={[0, -0.06, 0]} castShadow>
          <boxGeometry args={[0.26, 0.05, 0.05]} />
          <meshStandardMaterial color={woodD} roughness={0.85} />
        </mesh>
        {/* Blade */}
        <mesh position={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[0.06, 0.72, 0.03]} />
          <meshStandardMaterial color={woodL} roughness={0.75} />
        </mesh>
        {/* Blade edge */}
        <mesh position={[0.028, 0.35, 0]}>
          <boxGeometry args={[0.008, 0.68, 0.024]} />
          <meshStandardMaterial color="#d4a060" roughness={0.5} metalness={0.1} />
        </mesh>
        {/* Pommel */}
        <mesh position={[0, -0.38, 0]} castShadow>
          <boxGeometry args={[0.1, 0.09, 0.09]} />
          <meshStandardMaterial color={woodD} roughness={0.9} />
        </mesh>
      </group>

    </group>
  );
}
