import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float, Text, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ErrorBoundary } from "@/components/game/ErrorBoundary";

interface Props {
  onPlay: () => void;
}

function AnimatedTitle() {
  const topRef = useRef<THREE.Mesh>(null);
  const bottomRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (topRef.current) {
      topRef.current.position.y = 1.4 + Math.sin(t * 1.2) * 0.12;
      topRef.current.rotation.y = Math.sin(t * 0.5) * 0.15;
    }
    if (bottomRef.current) {
      bottomRef.current.position.y = 0.7 + Math.sin(t * 1.2 + 0.5) * 0.1;
      bottomRef.current.rotation.y = Math.sin(t * 0.5 + 0.3) * 0.1;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.3}>
        <Text
          ref={topRef}
          position={[0, 1.4, 0]}
          fontSize={0.65}
          maxWidth={6}
          textAlign="center"
          font={undefined}
          anchorX="center"
          anchorY="middle"
        >
          Cat Calico
          <meshStandardMaterial
            color="#ff8c00"
            metalness={0.5}
            roughness={0.2}
            emissive="#ff4400"
            emissiveIntensity={0.3}
          />
        </Text>
      </Float>
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.25}>
        <Text
          ref={bottomRef}
          position={[0, 0.7, 0]}
          fontSize={0.46}
          maxWidth={6}
          textAlign="center"
          font={undefined}
          anchorX="center"
          anchorY="middle"
        >
          Adventure
          <meshStandardMaterial
            color="#ffffff"
            metalness={0.3}
            roughness={0.3}
            emissive="#8888ff"
            emissiveIntensity={0.2}
          />
        </Text>
      </Float>
    </group>
  );
}

function CalicoMenuCat() {
  const groupRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.25;
      groupRef.current.position.y = -1.5 + Math.sin(t * 0.8) * 0.06;
    }
    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(t * 2.5) * 0.4;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.7) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.5, 0]}>
      {/* Body */}
      <mesh castShadow>
        <sphereGeometry args={[0.45, 16, 16]} />
        <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
      </mesh>
      {/* Orange patch */}
      <mesh position={[-0.18, 0.12, 0.28]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color="#c85010" roughness={0.8} />
      </mesh>
      {/* Black patch */}
      <mesh position={[0.22, 0.0, -0.18]}>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color="#111111" roughness={0.8} />
      </mesh>

      {/* Head */}
      <group ref={headRef} position={[0, 0.68, 0.12]}>
        <mesh castShadow>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
        </mesh>
        {/* Head orange patch */}
        <mesh position={[0.14, 0.06, 0.22]}>
          <sphereGeometry args={[0.13, 10, 10]} />
          <meshStandardMaterial color="#c85010" roughness={0.8} />
        </mesh>
        {/* Left ear */}
        <mesh position={[-0.16, 0.27, 0]} rotation={[0, 0, -0.35]}>
          <coneGeometry args={[0.09, 0.19, 8]} />
          <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
        </mesh>
        {/* Right ear */}
        <mesh position={[0.16, 0.27, 0]} rotation={[0, 0, 0.35]}>
          <coneGeometry args={[0.09, 0.19, 8]} />
          <meshStandardMaterial color="#c85010" roughness={0.8} />
        </mesh>
        {/* Eyes */}
        <mesh position={[-0.1, 0.04, 0.27]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial color="#d4a017" emissive="#aa7000" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0.1, 0.04, 0.27]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial color="#d4a017" emissive="#aa7000" emissiveIntensity={0.5} />
        </mesh>
        {/* Nose */}
        <mesh position={[0, -0.04, 0.29]}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshStandardMaterial color="#ff6b8a" />
        </mesh>
      </group>

      {/* Front legs */}
      <mesh position={[-0.2, -0.3, 0.2]}>
        <capsuleGeometry args={[0.07, 0.28, 6, 8]} />
        <meshStandardMaterial color="#c85010" roughness={0.8} />
      </mesh>
      <mesh position={[0.2, -0.3, 0.2]}>
        <capsuleGeometry args={[0.07, 0.28, 6, 8]} />
        <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
      </mesh>

      {/* Tail */}
      <mesh ref={tailRef} position={[0, 0.1, -0.45]}>
        <capsuleGeometry args={[0.048, 0.6, 6, 8]} />
        <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
      </mesh>
    </group>
  );
}

export default function MainMenu({ onPlay }: Props) {
  return (
    <div style={{
      width: "100%",
      height: "100%",
      position: "relative",
      background: "linear-gradient(180deg, #050015 0%, #130028 50%, #0d1a3a 100%)"
    }}>
      <ErrorBoundary>
        <Canvas
          camera={{ position: [0, 0.5, 7], fov: 55 }}
          style={{ position: "absolute", inset: 0 }}
          gl={{ antialias: true, failIfMajorPerformanceCaveat: false, powerPreference: "default" }}
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[5, 10, 5]} intensity={1.2} />
          <pointLight position={[-3, 2, 3]} color="#ff8c00" intensity={0.9} />
          <pointLight position={[3, 2, -3]} color="#4488ff" intensity={0.5} />
          <Stars radius={80} depth={50} count={3000} factor={4} saturation={0} fade speed={0.8} />
          <AnimatedTitle />
          <CalicoMenuCat />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
        </Canvas>
      </ErrorBoundary>

      <div style={{
        position: "absolute",
        bottom: "10%",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "14px",
        zIndex: 10,
        pointerEvents: "none",
      }}>
        <button
          onClick={onPlay}
          style={{
            pointerEvents: "all",
            padding: "16px 52px",
            fontSize: "20px",
            fontWeight: "bold",
            fontFamily: "Georgia, serif",
            background: "linear-gradient(135deg, #ff8c00, #ff4400)",
            color: "#fff",
            border: "2px solid rgba(255,200,100,0.5)",
            borderRadius: "50px",
            cursor: "pointer",
            boxShadow: "0 0 28px rgba(255,140,0,0.55), 0 4px 16px rgba(0,0,0,0.5)",
            letterSpacing: "2px",
            textShadow: "0 2px 4px rgba(0,0,0,0.5)",
            touchAction: "manipulation",
          }}
        >
          ▶  JUGAR
        </button>
        <p style={{
          color: "rgba(255,220,150,0.65)",
          fontSize: "13px",
          fontFamily: "Georgia, serif",
          letterSpacing: "1px",
          textAlign: "center",
          margin: 0,
        }}>
          Joystick izquierdo para moverse
        </p>
      </div>
    </div>
  );
}
