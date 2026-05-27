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
  const botRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (topRef.current) {
      topRef.current.position.y = 2.15 + Math.sin(t * 1.1) * 0.14;
      topRef.current.rotation.y = Math.sin(t * 0.45) * 0.18;
    }
    if (botRef.current) {
      botRef.current.position.y = 1.48 + Math.sin(t * 1.1 + 0.6) * 0.1;
      botRef.current.rotation.y = Math.sin(t * 0.45 + 0.3) * 0.1;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={0.12} floatIntensity={0.28}>
        <Text ref={topRef} position={[0, 2.15, 0]} fontSize={0.74} maxWidth={7}
          textAlign="center" anchorX="center" anchorY="middle">
          Cat Calico
          <meshStandardMaterial color="#ff8c00" metalness={0.45} roughness={0.2}
            emissive="#cc3300" emissiveIntensity={0.35} />
        </Text>
      </Float>
      <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.22}>
        <Text ref={botRef} position={[0, 1.48, 0]} fontSize={0.5} maxWidth={7}
          textAlign="center" anchorX="center" anchorY="middle">
          Adventure
          <meshStandardMaterial color="#ffffff" metalness={0.25} roughness={0.3}
            emissive="#5566ff" emissiveIntensity={0.25} />
        </Text>
      </Float>
    </group>
  );
}

function MenuCat() {
  const rootRef     = useRef<THREE.Group>(null);
  const headRef     = useRef<THREE.Group>(null);
  const tailARef    = useRef<THREE.Group>(null);
  const tailBRef    = useRef<THREE.Group>(null);
  const swordRef    = useRef<THREE.Group>(null);
  const leftEyeRef  = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);

  const blinkTimer = useRef(0);
  const blinking   = useRef(false);
  const blinkScale = useRef(1);

  const W  = "#f8f5ee";
  const OR = "#d06418";
  const BL = "#1a1a1a";
  const PK = "#ffb8c0";
  const NY = "#ffe066";
  const WD = "#7a4820";
  const WL = "#b07838";

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;

    // Blink
    blinkTimer.current += delta;
    if (!blinking.current && blinkTimer.current > 3.5) {
      blinking.current = true; blinkTimer.current = 0;
    }
    if (blinking.current) {
      blinkScale.current -= delta * 14;
      if (blinkScale.current <= 0.05) { blinkScale.current = 0.05; blinking.current = false; }
    } else {
      blinkScale.current = Math.min(1, blinkScale.current + delta * 14);
    }
    if (leftEyeRef.current)  leftEyeRef.current.scale.y  = blinkScale.current;
    if (rightEyeRef.current) rightEyeRef.current.scale.y = blinkScale.current;

    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(t * 0.38) * 0.3;
      rootRef.current.position.y = -1.5 + Math.sin(t * 0.9) * 0.07;
    }
    if (headRef.current) {
      headRef.current.rotation.z = Math.sin(t * 0.9) * 0.07;
      headRef.current.rotation.y = Math.sin(t * 0.55) * 0.1;
    }
    if (tailARef.current) tailARef.current.rotation.z = Math.sin(t * 2.4) * 0.55;
    if (tailBRef.current) tailBRef.current.rotation.z = Math.sin(t * 2.4 + 0.6) * 0.45;
    if (swordRef.current) swordRef.current.rotation.z = -0.6 + Math.sin(t * 1.2) * 0.13;
  });

  return (
    <group ref={rootRef} position={[0, -1.5, 0]}>

      {/* BODY */}
      <mesh castShadow>
        <boxGeometry args={[0.7, 0.5, 0.8]} />
        <meshStandardMaterial color={W} roughness={0.85} />
      </mesh>
      <mesh position={[0.26, 0.1, 0.22]} castShadow>
        <boxGeometry args={[0.32, 0.34, 0.44]} />
        <meshStandardMaterial color={OR} roughness={0.85} />
      </mesh>
      <mesh position={[0.12, 0.22, -0.16]} castShadow>
        <boxGeometry args={[0.3, 0.12, 0.38]} />
        <meshStandardMaterial color={OR} roughness={0.85} />
      </mesh>
      <mesh position={[-0.28, 0.02, -0.06]} castShadow>
        <boxGeometry args={[0.26, 0.38, 0.5]} />
        <meshStandardMaterial color={BL} roughness={0.85} />
      </mesh>
      <mesh position={[0.04, -0.1, 0.4]}>
        <boxGeometry args={[0.3, 0.26, 0.04]} />
        <meshStandardMaterial color="#ffffff" roughness={0.9} />
      </mesh>

      {/* HEAD — big chibi */}
      <group ref={headRef} position={[0, 0.62, 0.22]}>
        <mesh castShadow>
          <boxGeometry args={[0.78, 0.7, 0.72]} />
          <meshStandardMaterial color={W} roughness={0.85} />
        </mesh>
        <mesh position={[0.24, 0.1, 0.22]}>
          <boxGeometry args={[0.3, 0.36, 0.32]} />
          <meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        <mesh position={[0.22, 0.28, 0.06]}>
          <boxGeometry args={[0.26, 0.16, 0.46]} />
          <meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        <mesh position={[-0.22, 0.1, 0.2]}>
          <boxGeometry args={[0.28, 0.32, 0.28]} />
          <meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>
        <mesh position={[-0.18, 0.28, 0.04]}>
          <boxGeometry args={[0.22, 0.14, 0.46]} />
          <meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>

        {/* Ears */}
        <mesh position={[-0.28, 0.52, 0.04]} rotation={[0, 0, -0.22]} castShadow>
          <boxGeometry args={[0.18, 0.28, 0.14]} />
          <meshStandardMaterial color={W} roughness={0.85} />
        </mesh>
        <mesh position={[-0.275, 0.52, 0.06]} rotation={[0, 0, -0.22]}>
          <boxGeometry args={[0.1, 0.18, 0.07]} />
          <meshStandardMaterial color={PK} roughness={0.9} />
        </mesh>
        <mesh position={[0.28, 0.52, 0.04]} rotation={[0, 0, 0.22]} castShadow>
          <boxGeometry args={[0.18, 0.28, 0.14]} />
          <meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        <mesh position={[0.275, 0.52, 0.06]} rotation={[0, 0, 0.22]}>
          <boxGeometry args={[0.1, 0.18, 0.07]} />
          <meshStandardMaterial color={PK} roughness={0.9} />
        </mesh>

        {/* Left eye */}
        <group ref={leftEyeRef} position={[-0.2, 0.1, 0.37]}>
          <mesh><boxGeometry args={[0.16, 0.16, 0.03]} /><meshStandardMaterial color="#ffffff" /></mesh>
          <mesh position={[0, 0, 0.02]}><boxGeometry args={[0.12, 0.13, 0.03]} /><meshStandardMaterial color={NY} emissive={NY} emissiveIntensity={0.5} /></mesh>
          <mesh position={[0.01, 0, 0.04]}><boxGeometry args={[0.06, 0.1, 0.03]} /><meshStandardMaterial color="#080808" /></mesh>
          <mesh position={[0.046, 0.05, 0.06]}><boxGeometry args={[0.03, 0.03, 0.015]} /><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} /></mesh>
          <mesh position={[0.046, -0.03, 0.06]}><boxGeometry args={[0.016, 0.016, 0.015]} /><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} /></mesh>
        </group>

        {/* Right eye */}
        <group ref={rightEyeRef} position={[0.2, 0.1, 0.37]}>
          <mesh><boxGeometry args={[0.16, 0.16, 0.03]} /><meshStandardMaterial color="#ffffff" /></mesh>
          <mesh position={[0, 0, 0.02]}><boxGeometry args={[0.12, 0.13, 0.03]} /><meshStandardMaterial color={NY} emissive={NY} emissiveIntensity={0.5} /></mesh>
          <mesh position={[-0.01, 0, 0.04]}><boxGeometry args={[0.06, 0.1, 0.03]} /><meshStandardMaterial color="#080808" /></mesh>
          <mesh position={[0.046, 0.05, 0.06]}><boxGeometry args={[0.03, 0.03, 0.015]} /><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} /></mesh>
          <mesh position={[0.046, -0.03, 0.06]}><boxGeometry args={[0.016, 0.016, 0.015]} /><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} /></mesh>
        </group>

        {/* Nose */}
        <mesh position={[0, -0.06, 0.37]}>
          <boxGeometry args={[0.06, 0.04, 0.03]} />
          <meshStandardMaterial color="#ff7090" emissive="#ff2060" emissiveIntensity={0.2} />
        </mesh>
        {/* Smile */}
        <mesh position={[-0.04, -0.12, 0.37]} rotation={[0, 0, 0.4]}>
          <boxGeometry args={[0.06, 0.016, 0.015]} />
          <meshStandardMaterial color="#cc4466" />
        </mesh>
        <mesh position={[0.04, -0.12, 0.37]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.06, 0.016, 0.015]} />
          <meshStandardMaterial color="#cc4466" />
        </mesh>
        {/* Blush */}
        <mesh position={[-0.34, -0.06, 0.34]}>
          <boxGeometry args={[0.12, 0.06, 0.02]} />
          <meshStandardMaterial color="#ffaaaa" transparent opacity={0.5} />
        </mesh>
        <mesh position={[0.34, -0.06, 0.34]}>
          <boxGeometry args={[0.12, 0.06, 0.02]} />
          <meshStandardMaterial color="#ffaaaa" transparent opacity={0.5} />
        </mesh>
        {/* Whiskers */}
        <mesh position={[-0.32, -0.08, 0.37]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.22, 0.006, 0.005]} /><meshStandardMaterial color="#ddddcc" />
        </mesh>
        <mesh position={[-0.32, -0.13, 0.37]} rotation={[0, 0, -0.06]}>
          <boxGeometry args={[0.22, 0.006, 0.005]} /><meshStandardMaterial color="#ddddcc" />
        </mesh>
        <mesh position={[0.32, -0.08, 0.37]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.22, 0.006, 0.005]} /><meshStandardMaterial color="#ddddcc" />
        </mesh>
        <mesh position={[0.32, -0.13, 0.37]} rotation={[0, 0, 0.06]}>
          <boxGeometry args={[0.22, 0.006, 0.005]} /><meshStandardMaterial color="#ddddcc" />
        </mesh>
      </group>

      {/* LEGS */}
      <mesh position={[-0.23, -0.28, 0.3]} castShadow>
        <boxGeometry args={[0.22, 0.28, 0.22]} />
        <meshStandardMaterial color={OR} roughness={0.85} />
      </mesh>
      <mesh position={[0.23, -0.26, 0.3]} castShadow>
        <boxGeometry args={[0.22, 0.28, 0.22]} />
        <meshStandardMaterial color={W} roughness={0.85} />
      </mesh>
      <mesh position={[-0.25, -0.28, -0.28]} castShadow>
        <boxGeometry args={[0.24, 0.3, 0.24]} />
        <meshStandardMaterial color={BL} roughness={0.85} />
      </mesh>
      <mesh position={[0.25, -0.28, -0.28]} castShadow>
        <boxGeometry args={[0.24, 0.3, 0.24]} />
        <meshStandardMaterial color={W} roughness={0.85} />
      </mesh>

      {/* TAIL */}
      <group position={[0, 0.08, -0.42]}>
        <group ref={tailARef}>
          <mesh position={[0, 0, -0.18]} rotation={[-0.5, 0, 0]} castShadow>
            <boxGeometry args={[0.12, 0.12, 0.3]} />
            <meshStandardMaterial color={W} roughness={0.85} />
          </mesh>
          <group ref={tailBRef} position={[0, 0.04, -0.35]}>
            <mesh position={[0, 0, -0.16]} rotation={[-0.3, 0, 0]} castShadow>
              <boxGeometry args={[0.11, 0.11, 0.28]} />
              <meshStandardMaterial color={BL} roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.04, -0.33]} castShadow>
              <boxGeometry args={[0.1, 0.1, 0.14]} />
              <meshStandardMaterial color={OR} roughness={0.85} />
            </mesh>
          </group>
        </group>
      </group>

      {/* SWORD */}
      <group ref={swordRef} position={[0.44, -0.1, 0.28]} rotation={[0.25, 0.1, -0.6]}>
        <mesh position={[0, -0.42, 0]} castShadow>
          <boxGeometry args={[0.11, 0.1, 0.1]} /><meshStandardMaterial color={WD} roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.24, 0]} castShadow>
          <boxGeometry args={[0.07, 0.3, 0.07]} /><meshStandardMaterial color={WD} roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.07, 0]} castShadow>
          <boxGeometry args={[0.3, 0.055, 0.055]} /><meshStandardMaterial color={WD} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.38, 0]} castShadow>
          <boxGeometry args={[0.065, 0.76, 0.032]} /><meshStandardMaterial color={WL} roughness={0.72} />
        </mesh>
        <mesh position={[0.03, 0.38, 0]}>
          <boxGeometry args={[0.009, 0.7, 0.026]} /><meshStandardMaterial color="#ddb060" roughness={0.45} metalness={0.15} />
        </mesh>
        <mesh position={[0, -0.38, 0]} castShadow>
          <boxGeometry args={[0.1, 0.09, 0.09]} /><meshStandardMaterial color={WD} roughness={0.9} />
        </mesh>
      </group>

    </group>
  );
}

export default function MainMenu({ onPlay }: Props) {
  return (
    <div style={{
      width: "100%", height: "100%", position: "relative",
      background: "linear-gradient(180deg, #050015 0%, #130028 50%, #0d1a3a 100%)"
    }}>
      <ErrorBoundary>
        <Canvas
          camera={{ position: [0, 0.5, 7], fov: 55 }}
          style={{ position: "absolute", inset: 0 }}
          gl={{ antialias: true, failIfMajorPerformanceCaveat: false, powerPreference: "default" }}
        >
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 10, 5]} intensity={1.3} />
          <pointLight position={[-3, 2, 3]} color="#ff8c00" intensity={1.0} />
          <pointLight position={[3, 2, -3]} color="#4488ff" intensity={0.5} />
          <Stars radius={80} depth={50} count={3000} factor={4} saturation={0} fade speed={0.8} />
          <AnimatedTitle />
          <MenuCat />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
        </Canvas>
      </ErrorBoundary>

      <div style={{
        position: "absolute", bottom: "10%", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "14px",
        zIndex: 10, pointerEvents: "none",
      }}>
        <button
          onClick={onPlay}
          style={{
            pointerEvents: "all",
            padding: "18px 60px",
            fontSize: "22px",
            fontWeight: "bold",
            fontFamily: "Georgia, serif",
            background: "linear-gradient(135deg, #ff8c00, #ff4400)",
            color: "#fff",
            border: "2px solid rgba(255,200,100,0.5)",
            borderRadius: "50px",
            cursor: "pointer",
            boxShadow: "0 0 32px rgba(255,140,0,0.6), 0 4px 20px rgba(0,0,0,0.5)",
            letterSpacing: "3px",
            textShadow: "0 2px 4px rgba(0,0,0,0.5)",
            touchAction: "manipulation",
          }}
        >
          ▶  JUGAR
        </button>
        <p style={{
          color: "rgba(255,220,150,0.6)", fontSize: "13px",
          fontFamily: "Georgia, serif", letterSpacing: "1px",
          textAlign: "center", margin: 0,
        }}>
          Usa el joystick para explorar el mundo
        </p>
      </div>
    </div>
  );
}
