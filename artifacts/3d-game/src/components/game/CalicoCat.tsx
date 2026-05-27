import { useRef, MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  isMoving: MutableRefObject<boolean>;
}

export default function CalicoCat({ isMoving }: Props) {
  const bodyRef = useRef<THREE.Group>(null);
  const leftFrontLegRef = useRef<THREE.Mesh>(null);
  const rightFrontLegRef = useRef<THREE.Mesh>(null);
  const leftBackLegRef = useRef<THREE.Mesh>(null);
  const rightBackLegRef = useRef<THREE.Mesh>(null);
  const tailRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const moving = isMoving.current;

    if (moving) {
      // Walking animation
      const walkSpeed = 8;
      const legSwing = 0.4;
      if (leftFrontLegRef.current) leftFrontLegRef.current.rotation.x = Math.sin(t * walkSpeed) * legSwing;
      if (rightFrontLegRef.current) rightFrontLegRef.current.rotation.x = Math.sin(t * walkSpeed + Math.PI) * legSwing;
      if (leftBackLegRef.current) leftBackLegRef.current.rotation.x = Math.sin(t * walkSpeed + Math.PI) * legSwing;
      if (rightBackLegRef.current) rightBackLegRef.current.rotation.x = Math.sin(t * walkSpeed) * legSwing;

      if (bodyRef.current) {
        bodyRef.current.position.y = Math.abs(Math.sin(t * walkSpeed)) * 0.04;
      }
    } else {
      // Idle - gentle breathing
      if (bodyRef.current) {
        bodyRef.current.scale.y = 1 + Math.sin(t * 1.5) * 0.02;
      }
      if (leftFrontLegRef.current) leftFrontLegRef.current.rotation.x = 0;
      if (rightFrontLegRef.current) rightFrontLegRef.current.rotation.x = 0;
      if (leftBackLegRef.current) leftBackLegRef.current.rotation.x = 0;
      if (rightBackLegRef.current) rightBackLegRef.current.rotation.x = 0;
    }

    // Tail always wagging
    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(t * 2.5) * 0.45;
      tailRef.current.rotation.x = -0.3 + Math.sin(t * 1.2) * 0.1;
    }

    // Head slight idle motion
    if (headRef.current && !moving) {
      headRef.current.rotation.y = Math.sin(t * 0.7) * 0.08;
    }
  });

  return (
    <group ref={bodyRef}>
      {/* --- BODY --- */}
      {/* Main white body */}
      <mesh position={[0, 0.38, 0]} castShadow>
        <sphereGeometry args={[0.38, 16, 16]} />
        <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
      </mesh>
      {/* Orange patch on left side */}
      <mesh position={[-0.18, 0.42, 0.25]} castShadow>
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshStandardMaterial color="#c85010" roughness={0.8} />
      </mesh>
      {/* Black patch on right back */}
      <mesh position={[0.22, 0.38, -0.15]} castShadow>
        <sphereGeometry args={[0.17, 12, 12]} />
        <meshStandardMaterial color="#111111" roughness={0.8} />
      </mesh>
      {/* White belly */}
      <mesh position={[0, 0.24, 0.28]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color="#ffffff" roughness={0.9} />
      </mesh>

      {/* --- HEAD --- */}
      <group ref={headRef} position={[0, 0.82, 0.18]}>
        {/* White head base */}
        <mesh castShadow>
          <sphereGeometry args={[0.28, 16, 16]} />
          <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
        </mesh>
        {/* Orange patch over right eye */}
        <mesh position={[0.14, 0.06, 0.2]}>
          <sphereGeometry args={[0.12, 10, 10]} />
          <meshStandardMaterial color="#c85010" roughness={0.8} />
        </mesh>
        {/* Black patch over left eye */}
        <mesh position={[-0.12, 0.06, 0.2]}>
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshStandardMaterial color="#111111" roughness={0.8} />
        </mesh>

        {/* LEFT EAR */}
        <mesh position={[-0.16, 0.27, 0]} rotation={[0, 0, -0.35]} castShadow>
          <coneGeometry args={[0.09, 0.18, 8]} />
          <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
        </mesh>
        <mesh position={[-0.155, 0.27, 0.01]} rotation={[0, 0, -0.35]}>
          <coneGeometry args={[0.055, 0.12, 8]} />
          <meshStandardMaterial color="#ff9090" roughness={0.9} />
        </mesh>

        {/* RIGHT EAR */}
        <mesh position={[0.16, 0.27, 0]} rotation={[0, 0, 0.35]} castShadow>
          <coneGeometry args={[0.09, 0.18, 8]} />
          <meshStandardMaterial color="#c85010" roughness={0.8} />
        </mesh>
        <mesh position={[0.155, 0.27, 0.01]} rotation={[0, 0, 0.35]}>
          <coneGeometry args={[0.055, 0.12, 8]} />
          <meshStandardMaterial color="#ff9090" roughness={0.9} />
        </mesh>

        {/* EYES - amber/gold */}
        <mesh position={[-0.1, 0.04, 0.26]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial color="#d4a017" emissive="#aa7000" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[-0.1, 0.04, 0.27]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="#050505" />
        </mesh>
        <mesh position={[0.1, 0.04, 0.26]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial color="#d4a017" emissive="#aa7000" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0.1, 0.04, 0.27]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="#050505" />
        </mesh>

        {/* NOSE */}
        <mesh position={[0, -0.04, 0.27]}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshStandardMaterial color="#ff6b8a" />
        </mesh>

        {/* WHISKERS - left */}
        <mesh position={[-0.15, -0.04, 0.27]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.12, 0.005, 0.005]} />
          <meshStandardMaterial color="#e0e0e0" />
        </mesh>
        <mesh position={[-0.15, -0.06, 0.27]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.12, 0.005, 0.005]} />
          <meshStandardMaterial color="#e0e0e0" />
        </mesh>
        {/* WHISKERS - right */}
        <mesh position={[0.15, -0.04, 0.27]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.12, 0.005, 0.005]} />
          <meshStandardMaterial color="#e0e0e0" />
        </mesh>
        <mesh position={[0.15, -0.06, 0.27]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.12, 0.005, 0.005]} />
          <meshStandardMaterial color="#e0e0e0" />
        </mesh>
      </group>

      {/* --- FRONT LEGS --- */}
      <mesh ref={leftFrontLegRef} position={[-0.2, 0.14, 0.22]}>
        <capsuleGeometry args={[0.07, 0.28, 8, 8]} />
        <meshStandardMaterial color="#c85010" roughness={0.8} />
      </mesh>
      <mesh ref={rightFrontLegRef} position={[0.2, 0.14, 0.22]}>
        <capsuleGeometry args={[0.07, 0.28, 8, 8]} />
        <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
      </mesh>

      {/* --- BACK LEGS --- */}
      <mesh ref={leftBackLegRef} position={[-0.22, 0.12, -0.18]}>
        <capsuleGeometry args={[0.08, 0.3, 8, 8]} />
        <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
      </mesh>
      <mesh ref={rightBackLegRef} position={[0.22, 0.12, -0.18]}>
        <capsuleGeometry args={[0.08, 0.3, 8, 8]} />
        <meshStandardMaterial color="#111111" roughness={0.8} />
      </mesh>

      {/* --- TAIL --- */}
      <mesh ref={tailRef} position={[0, 0.44, -0.38]}>
        <capsuleGeometry args={[0.045, 0.55, 8, 8]} />
        <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
      </mesh>
      {/* Tail tip orange */}
      <mesh position={[0, 0.6, -0.62]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color="#c85010" roughness={0.8} />
      </mesh>
    </group>
  );
}
