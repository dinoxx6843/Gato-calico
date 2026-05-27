import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Text } from "@react-three/drei";
import * as THREE from "three";
import { ErrorBoundary } from "@/components/game/ErrorBoundary";

interface Props { onPlay: () => void; }

/* ─── Floating pixel squares ─── */
function PixelParticles() {
  const groupRef = useRef<THREE.Group>(null);
  const count = 28;
  const particles = useRef(
    Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 14,
      y: -4 + Math.random() * 12,
      z: -3 + Math.random() * 2,
      speed: 0.4 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      size: 0.04 + Math.random() * 0.12,
      color: ["#ff8c00","#ff4400","#ffee44","#ff66aa","#44ccff","#88ff44"][i % 6],
    }))
  ).current;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, i) => {
      const p = particles[i];
      child.position.y = p.y + Math.sin(t * p.speed + p.phase) * 0.6;
      child.position.x = p.x + Math.cos(t * p.speed * 0.5 + p.phase) * 0.3;
      child.rotation.z = t * p.speed * 0.8;
    });
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <boxGeometry args={[p.size, p.size, p.size]} />
          <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/* ─── Animated title ─── */
function Title({ visible }: { visible: boolean }) {
  const catRef  = useRef<THREE.Mesh>(null);
  const advRef  = useRef<THREE.Mesh>(null);
  const mapRef  = useRef<THREE.Mesh>(null);
  const posY    = useRef({ cat: 6, adv: 6, map: -6 });

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const lerp = 4.5 * delta;
    if (visible) {
      posY.current.cat = THREE.MathUtils.lerp(posY.current.cat, 2.3, lerp);
      posY.current.adv = THREE.MathUtils.lerp(posY.current.adv, 1.45, lerp * 0.85);
      posY.current.map = THREE.MathUtils.lerp(posY.current.map, 0.6, lerp * 0.7);
    }
    if (catRef.current) {
      catRef.current.position.y = posY.current.cat + Math.sin(t * 1.1) * 0.1;
      catRef.current.rotation.y = Math.sin(t * 0.4) * 0.12;
    }
    if (advRef.current) {
      advRef.current.position.y = posY.current.adv + Math.sin(t * 1.1 + 0.6) * 0.07;
    }
    if (mapRef.current) {
      mapRef.current.position.y = posY.current.map;
      (mapRef.current.material as THREE.MeshStandardMaterial).opacity =
        THREE.MathUtils.lerp(
          (mapRef.current.material as THREE.MeshStandardMaterial).opacity,
          visible ? 1 : 0,
          lerp * 0.5
        );
    }
  });

  return (
    <group>
      <Text ref={catRef} position={[0, 6, 0]} fontSize={0.82} maxWidth={9}
        textAlign="center" anchorX="center" anchorY="middle" letterSpacing={0.06}>
        Cat Calico
        <meshStandardMaterial color="#ff8c00" metalness={0.5} roughness={0.18}
          emissive="#cc3300" emissiveIntensity={0.45} />
      </Text>
      <Text ref={advRef} position={[0, 6, 0]} fontSize={0.52} maxWidth={9}
        textAlign="center" anchorX="center" anchorY="middle">
        Adventure
        <meshStandardMaterial color="#ffffff" metalness={0.3} roughness={0.25}
          emissive="#6677ff" emissiveIntensity={0.3} />
      </Text>
      <Text ref={mapRef} position={[0, -6, 0]} fontSize={0.28} maxWidth={9}
        textAlign="center" anchorX="center" anchorY="middle" letterSpacing={0.12}>
        ── THE KITTEN HILL ──
        <meshStandardMaterial color="#ffe080" emissive="#ffaa00" emissiveIntensity={0.55}
          transparent opacity={0} />
      </Text>
    </group>
  );
}

/* ─── Menu 3D Cat — pixel-art fat calico style ─── */
function MenuCat({ visible }: { visible: boolean }) {
  const rootRef     = useRef<THREE.Group>(null);
  const headRef     = useRef<THREE.Group>(null);
  const tailARef    = useRef<THREE.Group>(null);
  const tailBRef    = useRef<THREE.Group>(null);
  const leftEyeRef  = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const swordRef    = useRef<THREE.Group>(null);

  const blinkTimer  = useRef(0);
  const blinking    = useRef(false);
  const blinkScale  = useRef(1);
  const posY        = useRef(-8);

  const W  = "#f5f0e8";
  const OR = "#c85810";
  const BL = "#1c1c1c";
  const PK = "#f0a0a8";
  const NY = "#f0c840";
  const WD = "#7a4820";
  const WL = "#c09040";

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;

    // Slide in from below
    if (visible) posY.current = THREE.MathUtils.lerp(posY.current, -1.7, 5 * delta);
    if (rootRef.current) {
      rootRef.current.position.y = posY.current;
      rootRef.current.rotation.y = Math.sin(t * 0.38) * 0.28;
    }

    // Blink
    blinkTimer.current += delta;
    if (!blinking.current && blinkTimer.current > 3.8) {
      blinking.current = true; blinkTimer.current = 0;
    }
    blinking.current
      ? (blinkScale.current = Math.max(0.05, blinkScale.current - delta * 16),
         blinkScale.current <= 0.05 && (blinking.current = false))
      : (blinkScale.current = Math.min(1, blinkScale.current + delta * 16));
    leftEyeRef.current  && (leftEyeRef.current.scale.y  = blinkScale.current);
    rightEyeRef.current && (rightEyeRef.current.scale.y = blinkScale.current);

    // Head sway
    headRef.current && (headRef.current.rotation.z = Math.sin(t * 0.9) * 0.07,
                        headRef.current.rotation.y = Math.sin(t * 0.55) * 0.1);

    // Tail wag
    tailARef.current && (tailARef.current.rotation.z = Math.sin(t * 2.8) * 0.7);
    tailBRef.current && (tailBRef.current.rotation.z = Math.sin(t * 2.8 + 0.7) * 0.5);

    // Sword idle float
    swordRef.current && (swordRef.current.rotation.z = -1.5 + Math.sin(t * 1.3) * 0.1);
  });

  return (
    <group ref={rootRef} position={[0, -8, 0]}>
      {/* Body */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.0, 0.85, 0.88]} />
        <meshStandardMaterial color={W} roughness={0.85} />
      </mesh>
      <mesh position={[0.38, 0.52, 0.3]} castShadow>
        <boxGeometry args={[0.3, 0.56, 0.3]} />
        <meshStandardMaterial color={OR} roughness={0.85} />
      </mesh>
      <mesh position={[0.28, 0.72, 0.08]} castShadow>
        <boxGeometry args={[0.36, 0.22, 0.68]} />
        <meshStandardMaterial color={OR} roughness={0.85} />
      </mesh>
      <mesh position={[-0.34, 0.38, 0.08]} castShadow>
        <boxGeometry args={[0.34, 0.62, 0.6]} />
        <meshStandardMaterial color={BL} roughness={0.85} />
      </mesh>
      <mesh position={[-0.06, 0.25, 0.42]} castShadow>
        <boxGeometry args={[0.48, 0.36, 0.1]} />
        <meshStandardMaterial color={BL} roughness={0.85} />
      </mesh>

      {/* Head */}
      <group ref={headRef} position={[0, 1.04, 0.28]}>
        <mesh castShadow>
          <boxGeometry args={[0.72, 0.64, 0.66]} />
          <meshStandardMaterial color={W} roughness={0.85} />
        </mesh>
        <mesh position={[0.26, 0.08, 0.26]}>
          <boxGeometry args={[0.22, 0.44, 0.18]} /><meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        <mesh position={[0.2, 0.24, 0.08]}>
          <boxGeometry args={[0.3, 0.18, 0.54]} /><meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        <mesh position={[-0.24, 0.16, 0.2]}>
          <boxGeometry args={[0.24, 0.36, 0.3]} /><meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>
        <mesh position={[-0.18, 0.26, 0.04]}>
          <boxGeometry args={[0.3, 0.14, 0.5]} /><meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>
        {/* Ears */}
        <mesh position={[-0.24, 0.46, 0.02]} castShadow>
          <boxGeometry args={[0.2, 0.22, 0.14]} /><meshStandardMaterial color={BL} roughness={0.85} />
        </mesh>
        <mesh position={[-0.24, 0.47, 0.06]}>
          <boxGeometry args={[0.1, 0.12, 0.07]} /><meshStandardMaterial color={PK} />
        </mesh>
        <mesh position={[0.24, 0.46, 0.02]} castShadow>
          <boxGeometry args={[0.2, 0.22, 0.14]} /><meshStandardMaterial color={OR} roughness={0.85} />
        </mesh>
        <mesh position={[0.24, 0.47, 0.06]}>
          <boxGeometry args={[0.1, 0.12, 0.07]} /><meshStandardMaterial color={PK} />
        </mesh>
        {/* Eyes */}
        <group ref={leftEyeRef} position={[-0.19, 0.08, 0.34]}>
          <mesh><boxGeometry args={[0.18, 0.18, 0.03]} /><meshStandardMaterial color="#fff" /></mesh>
          <mesh position={[0,0,0.02]}><boxGeometry args={[0.14,0.14,0.03]} /><meshStandardMaterial color={NY} emissive={NY} emissiveIntensity={0.5} /></mesh>
          <mesh position={[0.02,0,0.04]}><boxGeometry args={[0.07,0.12,0.03]} /><meshStandardMaterial color="#080808" /></mesh>
          <mesh position={[0.05,0.055,0.065]}><boxGeometry args={[0.034,0.034,0.016]} /><meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={1} /></mesh>
        </group>
        <group ref={rightEyeRef} position={[0.19, 0.08, 0.34]}>
          <mesh><boxGeometry args={[0.18, 0.18, 0.03]} /><meshStandardMaterial color="#fff" /></mesh>
          <mesh position={[0,0,0.02]}><boxGeometry args={[0.14,0.14,0.03]} /><meshStandardMaterial color={NY} emissive={NY} emissiveIntensity={0.5} /></mesh>
          <mesh position={[-0.02,0,0.04]}><boxGeometry args={[0.07,0.12,0.03]} /><meshStandardMaterial color="#080808" /></mesh>
          <mesh position={[0.05,0.055,0.065]}><boxGeometry args={[0.034,0.034,0.016]} /><meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={1} /></mesh>
        </group>
        {/* Nose + smile */}
        <mesh position={[0,-0.07,0.34]}><boxGeometry args={[0.07,0.045,0.03]} /><meshStandardMaterial color="#ff6080" emissive="#ff1050" emissiveIntensity={0.25} /></mesh>
        <mesh position={[-0.04,-0.14,0.34]} rotation={[0,0,0.4]}><boxGeometry args={[0.065,0.016,0.014]} /><meshStandardMaterial color="#bb3355" /></mesh>
        <mesh position={[0.04,-0.14,0.34]} rotation={[0,0,-0.4]}><boxGeometry args={[0.065,0.016,0.014]} /><meshStandardMaterial color="#bb3355" /></mesh>
        {/* Blush */}
        <mesh position={[-0.32,-0.06,0.32]}><boxGeometry args={[0.14,0.07,0.02]} /><meshStandardMaterial color="#ffaaaa" transparent opacity={0.45} /></mesh>
        <mesh position={[0.32,-0.06,0.32]}><boxGeometry args={[0.14,0.07,0.02]} /><meshStandardMaterial color="#ffaaaa" transparent opacity={0.45} /></mesh>
      </group>

      {/* Legs */}
      <mesh position={[-0.34, 0.02, 0.36]} castShadow>
        <boxGeometry args={[0.26, 0.24, 0.26]} /><meshStandardMaterial color={W} roughness={0.85} />
      </mesh>
      <mesh position={[0.34, 0.02, 0.36]} castShadow>
        <boxGeometry args={[0.26, 0.24, 0.26]} /><meshStandardMaterial color={OR} roughness={0.85} />
      </mesh>
      <mesh position={[-0.36, 0.0, -0.3]} castShadow>
        <boxGeometry args={[0.28, 0.22, 0.26]} /><meshStandardMaterial color={BL} roughness={0.85} />
      </mesh>
      <mesh position={[0.36, 0.0, -0.3]} castShadow>
        <boxGeometry args={[0.28, 0.22, 0.26]} /><meshStandardMaterial color={W} roughness={0.85} />
      </mesh>

      {/* Tail */}
      <group position={[0.44, 0.48, -0.46]}>
        <group ref={tailARef}>
          <mesh position={[0.08, 0.04, -0.15]} rotation={[0.3,-0.4,0.3]} castShadow>
            <boxGeometry args={[0.18,0.18,0.32]} /><meshStandardMaterial color={OR} roughness={0.85} />
          </mesh>
          <group ref={tailBRef} position={[0.18, 0.1, -0.32]}>
            <mesh position={[0.08, 0.08, -0.14]} rotation={[0.2,-0.5,0.3]} castShadow>
              <boxGeometry args={[0.16,0.16,0.28]} /><meshStandardMaterial color={BL} roughness={0.85} />
            </mesh>
            <mesh position={[0.22, 0.2, -0.38]} castShadow>
              <boxGeometry args={[0.14,0.14,0.2]} /><meshStandardMaterial color={W} roughness={0.85} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Sword */}
      <group ref={swordRef} position={[0.56, 0.35, 0.36]} rotation={[-0.3, 0.15, -1.5]}>
        <mesh position={[0, -0.44, 0]} castShadow><boxGeometry args={[0.12, 0.1, 0.1]} /><meshStandardMaterial color={WD} roughness={0.9} /></mesh>
        <mesh position={[0, -0.26, 0]} castShadow><boxGeometry args={[0.075, 0.32, 0.075]} /><meshStandardMaterial color={WD} roughness={0.9} /></mesh>
        <mesh position={[0, -0.07, 0]} castShadow><boxGeometry args={[0.34, 0.06, 0.06]} /><meshStandardMaterial color={WD} roughness={0.85} /></mesh>
        <mesh position={[0, 0.42, 0]} castShadow><boxGeometry args={[0.068, 0.82, 0.034]} /><meshStandardMaterial color={WL} roughness={0.68} /></mesh>
        <mesh position={[0.032, 0.42, 0]}><boxGeometry args={[0.01, 0.76, 0.028]} /><meshStandardMaterial color="#e8c870" roughness={0.4} metalness={0.18} /></mesh>
      </group>

      {/* Glow base */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.5, 3.5]} />
        <meshStandardMaterial color="#ff6600" emissive="#ff6600" emissiveIntensity={0.15} transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

/* ─── Ground ring decorative tiles ─── */
function GroundDecor() {
  const tiles = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    return { x: Math.cos(angle) * 3.2, z: Math.sin(angle) * 3.2, color: i % 2 === 0 ? "#2a6a20" : "#3a8a30" };
  });
  return (
    <group position={[0, -2.1, 0]}>
      {tiles.map((t, i) => (
        <mesh key={i} position={[t.x, 0, t.z]}>
          <boxGeometry args={[0.55, 0.08, 0.55]} />
          <meshStandardMaterial color={t.color} roughness={0.9} />
        </mesh>
      ))}
      {/* Center platform */}
      <mesh>
        <boxGeometry args={[4.0, 0.14, 4.0]} />
        <meshStandardMaterial color="#3a8030" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.11, 0]}>
        <boxGeometry args={[2.8, 0.08, 2.8]} />
        <meshStandardMaterial color="#4a9a3a" roughness={0.88} />
      </mesh>
    </group>
  );
}

export default function MainMenu({ onPlay }: Props) {
  const [visible, setVisible] = useState(false);
  const [playClicked, setPlayClicked] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(id);
  }, []);

  const handlePlay = () => {
    setPlayClicked(true);
    setTimeout(onPlay, 600);
  };

  return (
    <div style={{
      width: "100%", height: "100%", position: "relative",
      background: "radial-gradient(ellipse at 50% 60%, #0d0025 0%, #040010 50%, #000008 100%)",
      overflow: "hidden",
    }}>
      {/* Pixel scanline overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
        background: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
      }} />

      {/* Vignette */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
        background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)",
      }} />

      <ErrorBoundary>
        <Canvas
          camera={{ position: [0, 1.5, 8], fov: 52 }}
          style={{ position: "absolute", inset: 0, zIndex: 0 }}
          gl={{ antialias: true, failIfMajorPerformanceCaveat: false, powerPreference: "default" }}
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[5, 10, 5]} intensity={1.2} />
          <pointLight position={[-3, 3, 3]} color="#ff8c00" intensity={1.6} distance={12} />
          <pointLight position={[3, 2, -3]} color="#4444ff" intensity={0.8} distance={10} />
          <pointLight position={[0, 0, 4]} color="#ff6600" intensity={0.6} distance={6} />
          <Stars radius={80} depth={50} count={4000} factor={4} saturation={0} fade speed={0.6} />
          <PixelParticles />
          <Title visible={visible} />
          <MenuCat visible={visible} />
          <GroundDecor />
        </Canvas>
      </ErrorBoundary>

      {/* HUD layer */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 10,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "flex-end",
        paddingBottom: "8%",
        pointerEvents: "none",
        opacity: playClicked ? 0 : 1,
        transition: "opacity 0.5s ease",
      }}>

        {/* Map badge */}
        <div
          style={{
            marginBottom: "22px",
            padding: "6px 22px",
            background: "rgba(255,160,0,0.12)",
            border: "1px solid rgba(255,160,0,0.35)",
            borderRadius: "40px",
            color: "rgba(255,210,100,0.75)",
            fontSize: "12px",
            fontFamily: "Georgia, serif",
            letterSpacing: "3px",
            textTransform: "uppercase",
            opacity: visible ? 1 : 0,
            transform: `translateY(${visible ? 0 : 20}px)`,
            transition: "opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s",
          }}
        >
          🗺 The Kitten Hill
        </div>

        {/* Play button */}
        <button
          onClick={handlePlay}
          style={{
            pointerEvents: "all",
            padding: "20px 72px",
            fontSize: "24px",
            fontWeight: "bold",
            fontFamily: "Georgia, serif",
            background: "linear-gradient(135deg, #ff9010, #ff3a00)",
            color: "#fff",
            border: "none",
            borderRadius: "60px",
            cursor: "pointer",
            boxShadow: "0 0 40px rgba(255,140,0,0.7), 0 0 80px rgba(255,80,0,0.3), 0 6px 24px rgba(0,0,0,0.6)",
            letterSpacing: "4px",
            textShadow: "0 2px 6px rgba(0,0,0,0.6)",
            touchAction: "manipulation",
            outline: "none",
            opacity: visible ? 1 : 0,
            transform: `scale(${visible ? 1 : 0.8})`,
            transition: "opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s",
            animation: visible ? "pulse-glow 2s ease-in-out infinite" : "none",
          }}
        >
          ▶ &nbsp; JUGAR
        </button>

        {/* Hint text */}
        <p style={{
          marginTop: "16px",
          color: "rgba(255,200,120,0.45)",
          fontSize: "12px",
          fontFamily: "Georgia, serif",
          letterSpacing: "2px",
          textAlign: "center",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease 0.9s",
        }}>
          Joystick para mover · ↑ Saltar · ⚔️ Atacar
        </p>
      </div>

      {/* CSS animations */}
      <style>{`
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 40px rgba(255,140,0,0.7), 0 0 80px rgba(255,80,0,0.3), 0 6px 24px rgba(0,0,0,0.6); }
          50%       { box-shadow: 0 0 60px rgba(255,160,0,0.9), 0 0 120px rgba(255,80,0,0.5), 0 6px 24px rgba(0,0,0,0.6); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
