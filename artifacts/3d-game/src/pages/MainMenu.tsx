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
      topRef.current.position.y = 2.1 + Math.sin(t * 1.1) * 0.14;
      topRef.current.rotation.y = Math.sin(t * 0.45) * 0.18;
    }
    if (bottomRef.current) {
      bottomRef.current.position.y = 1.45 + Math.sin(t * 1.1 + 0.6) * 0.1;
      bottomRef.current.rotation.y = Math.sin(t * 0.45 + 0.3) * 0.1;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={0.12} floatIntensity={0.28}>
        <Text
          ref={topRef}
          position={[0, 2.1, 0]}
          fontSize={0.72}
          maxWidth={7}
          textAlign="center"
          anchorX="center"
          anchorY="middle"
        >
          Cat Calico
          <meshStandardMaterial
            color="#ff8c00"
            metalness={0.45}
            roughness={0.2}
            emissive="#cc3300"
            emissiveIntensity={0.35}
          />
        </Text>
      </Float>
      <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.22}>
        <Text
          ref={bottomRef}
          position={[0, 1.45, 0]}
          fontSize={0.5}
          maxWidth={7}
          textAlign="center"
          anchorX="center"
          anchorY="middle"
        >
          Adventure
          <meshStandardMaterial
            color="#ffffff"
            metalness={0.25}
            roughness={0.3}
            emissive="#5566ff"
            emissiveIntensity={0.25}
          />
        </Text>
      </Float>
    </group>
  );
}

// Chunky pachón menu cat
function MenuCat() {
  const rootRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const swordRef = useRef<THREE.Group>(null);

  const white = "#f7f5f0";
  const orange = "#c85c10";
  const black = "#141414";
  const pinkInner = "#ffb0b0";
  const eyeColor = "#d4a820";
  const woodDark = "#6b3f1a";
  const woodLight = "#a0622a";

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(t * 0.38) * 0.28;
      rootRef.current.position.y = -1.6 + Math.sin(t * 0.9) * 0.07;
    }
    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(t * 2.2) * 0.55;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.65) * 0.1;
    }
    if (swordRef.current) {
      swordRef.current.rotation.z = -0.55 + Math.sin(t * 1.2) * 0.12;
    }
  });

  return (
    <group ref={rootRef} position={[0, -1.6, 0]}>
      {/* BODY */}
      <mesh castShadow>
        <boxGeometry args={[0.72, 0.62, 0.84]} />
        <meshStandardMaterial color={white} roughness={0.85} />
      </mesh>
      <mesh castShadow>
        <sphereGeometry args={[0.43, 14, 14]} />
        <meshStandardMaterial color={white} roughness={0.85} />
      </mesh>
      {/* Orange patch right front */}
      <mesh position={[0.28, 0.5, 0.35]}>
        <sphereGeometry args={[0.28, 12, 12]} />
        <meshStandardMaterial color={orange} roughness={0.85} />
      </mesh>
      {/* Orange back top */}
      <mesh position={[0.1, 0.65, -0.18]}>
        <sphereGeometry args={[0.2, 10, 10]} />
        <meshStandardMaterial color={orange} roughness={0.85} />
      </mesh>
      {/* Black patch left */}
      <mesh position={[-0.3, 0.44, -0.1]}>
        <sphereGeometry args={[0.24, 12, 12]} />
        <meshStandardMaterial color={black} roughness={0.85} />
      </mesh>
      <mesh position={[-0.18, 0.18, 0.28]}>
        <sphereGeometry args={[0.13, 10, 10]} />
        <meshStandardMaterial color={black} roughness={0.85} />
      </mesh>
      {/* White belly */}
      <mesh position={[0, 0.28, 0.36]}>
        <sphereGeometry args={[0.26, 12, 12]} />
        <meshStandardMaterial color="#ffffff" roughness={0.9} />
      </mesh>

      {/* HEAD */}
      <group ref={headRef} position={[0, 0.9, 0.28]}>
        <mesh castShadow>
          <boxGeometry args={[0.62, 0.56, 0.56]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>
        <mesh castShadow>
          <sphereGeometry args={[0.34, 14, 14]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>
        {/* Orange patches face */}
        <mesh position={[0.22, 0.06, 0.22]}>
          <sphereGeometry args={[0.18, 10, 10]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>
        <mesh position={[0.18, 0.28, 0.04]}>
          <sphereGeometry args={[0.14, 10, 10]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>
        {/* Black patches face */}
        <mesh position={[-0.2, 0.08, 0.2]}>
          <sphereGeometry args={[0.14, 10, 10]} />
          <meshStandardMaterial color={black} roughness={0.85} />
        </mesh>
        <mesh position={[-0.15, 0.26, 0]}>
          <sphereGeometry args={[0.12, 10, 10]} />
          <meshStandardMaterial color={black} roughness={0.85} />
        </mesh>
        {/* Left ear */}
        <mesh position={[-0.22, 0.42, 0.02]} rotation={[0, 0, -0.28]}>
          <coneGeometry args={[0.1, 0.22, 8]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>
        <mesh position={[-0.215, 0.42, 0.03]} rotation={[0, 0, -0.28]}>
          <coneGeometry args={[0.065, 0.15, 8]} />
          <meshStandardMaterial color={pinkInner} roughness={0.9} />
        </mesh>
        {/* Right ear orange */}
        <mesh position={[0.22, 0.42, 0.02]} rotation={[0, 0, 0.28]}>
          <coneGeometry args={[0.1, 0.22, 8]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>
        <mesh position={[0.215, 0.42, 0.03]} rotation={[0, 0, 0.28]}>
          <coneGeometry args={[0.065, 0.15, 8]} />
          <meshStandardMaterial color={pinkInner} roughness={0.9} />
        </mesh>
        {/* Eyes left */}
        <mesh position={[-0.12, 0.06, 0.33]}>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[-0.12, 0.06, 0.365]}>
          <sphereGeometry args={[0.052, 10, 10]} />
          <meshStandardMaterial color={eyeColor} emissive={eyeColor} emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[-0.12, 0.06, 0.4]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#0a0a0a" />
        </mesh>
        <mesh position={[-0.1, 0.09, 0.415]}>
          <sphereGeometry args={[0.013, 6, 6]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
        </mesh>
        {/* Eyes right */}
        <mesh position={[0.12, 0.06, 0.33]}>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.12, 0.06, 0.365]}>
          <sphereGeometry args={[0.052, 10, 10]} />
          <meshStandardMaterial color={eyeColor} emissive={eyeColor} emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0.12, 0.06, 0.4]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#0a0a0a" />
        </mesh>
        <mesh position={[0.14, 0.09, 0.415]}>
          <sphereGeometry args={[0.013, 6, 6]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
        </mesh>
        {/* Nose */}
        <mesh position={[0, -0.04, 0.365]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#ff7090" />
        </mesh>
        {/* Chubby cheeks */}
        <mesh position={[-0.26, -0.04, 0.26]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#f0d0c0" roughness={0.9} transparent opacity={0.45} />
        </mesh>
        <mesh position={[0.26, -0.04, 0.26]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#f0d0c0" roughness={0.9} transparent opacity={0.45} />
        </mesh>
        {/* Whiskers */}
        <mesh position={[-0.18, -0.06, 0.34]} rotation={[0, 0, 0.08]}>
          <boxGeometry args={[0.18, 0.004, 0.004]} />
          <meshStandardMaterial color="#ddddcc" />
        </mesh>
        <mesh position={[0.18, -0.06, 0.34]} rotation={[0, 0, -0.08]}>
          <boxGeometry args={[0.18, 0.004, 0.004]} />
          <meshStandardMaterial color="#ddddcc" />
        </mesh>
      </group>

      {/* LEGS */}
      <mesh position={[-0.26, 0.06, 0.3]}>
        <capsuleGeometry args={[0.1, 0.26, 6, 8]} />
        <meshStandardMaterial color={orange} roughness={0.85} />
      </mesh>
      <mesh position={[0.26, 0.1, 0.3]}>
        <capsuleGeometry args={[0.1, 0.28, 6, 8]} />
        <meshStandardMaterial color={white} roughness={0.85} />
      </mesh>
      <mesh position={[-0.28, 0.04, -0.28]}>
        <capsuleGeometry args={[0.11, 0.28, 6, 8]} />
        <meshStandardMaterial color={black} roughness={0.85} />
      </mesh>
      <mesh position={[0.28, 0.04, -0.28]}>
        <capsuleGeometry args={[0.11, 0.28, 6, 8]} />
        <meshStandardMaterial color={white} roughness={0.85} />
      </mesh>

      {/* TAIL */}
      <group ref={tailRef} position={[0, 0.44, -0.45]}>
        <mesh rotation={[-0.5, 0, 0]}>
          <capsuleGeometry args={[0.06, 0.55, 6, 8]} />
          <meshStandardMaterial color={white} roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.1, -0.44]}>
          <sphereGeometry args={[0.075, 8, 8]} />
          <meshStandardMaterial color={orange} roughness={0.85} />
        </mesh>
      </group>

      {/* WOODEN SWORD */}
      <group ref={swordRef} position={[0.38, 0.32, 0.26]} rotation={[0.3, 0.1, -0.55]}>
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.033, 0.038, 0.32, 8]} />
          <meshStandardMaterial color={woodDark} roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.06, 0]}>
          <boxGeometry args={[0.22, 0.045, 0.045]} />
          <meshStandardMaterial color={woodDark} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.32, 0]}>
          <boxGeometry args={[0.055, 0.72, 0.028]} />
          <meshStandardMaterial color={woodLight} roughness={0.75} />
        </mesh>
        <mesh position={[0.025, 0.32, 0]}>
          <boxGeometry args={[0.006, 0.68, 0.022]} />
          <meshStandardMaterial color="#d4a060" roughness={0.5} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.38, 0]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshStandardMaterial color={woodDark} roughness={0.9} />
        </mesh>
      </group>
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
          <ambientLight intensity={0.38} />
          <directionalLight position={[5, 10, 5]} intensity={1.2} />
          <pointLight position={[-3, 2, 3]} color="#ff8c00" intensity={0.9} />
          <pointLight position={[3, 2, -3]} color="#4488ff" intensity={0.5} />
          <Stars radius={80} depth={50} count={3000} factor={4} saturation={0} fade speed={0.8} />
          <AnimatedTitle />
          <MenuCat />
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
