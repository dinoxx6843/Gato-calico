import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

/* ─── NPC definitions ──────────────────────────────── */
const NPC_DEFS = [
  {
    id: "tabby",
    name: "Naranja",
    pos: [-20, 0, -20] as [number, number, number],
    // Tabby: orange striped
    body: "#c85810", bodyAlt: "#8a3a08", belly: "#f5e8d0",
    earL: "#c85810", earR: "#c85810",
    messages: ["¡Bienvenido a The Kitten Hill! 🐱", "¿Has explorado el bosque? 🌲", "Cuidado con los árboles!", "¡Mochi, qué espada tan genial!"],
  },
  {
    id: "tuxedo",
    name: "Esmoquin",
    pos: [18, 0, -18] as [number, number, number],
    // Tuxedo: black + white
    body: "#1a1a1a", bodyAlt: "#f5f5f5", belly: "#f5f5f5",
    earL: "#1a1a1a", earR: "#1a1a1a",
    messages: ["¡Buenos días, caballero! 🎩", "Soy el alcalde del pueblo~", "¿Necesitas alguna misión?", "Miau miau miau... 😌"],
  },
  {
    id: "siamese",
    name: "Creme",
    pos: [-15, 0, 16] as [number, number, number],
    // Siamese: cream + dark points
    body: "#e8d8b0", bodyAlt: "#4a2010", belly: "#f0e8cc",
    earL: "#4a2010", earR: "#4a2010",
    messages: ["Miau~ 🌸", "¿Quieres pescar? 🐟", "Hay un estanque al este~", "¡Los peces están deliciosos!"],
  },
  {
    id: "ginger",
    name: "Canela",
    pos: [20, 0, 18] as [number, number, number],
    // Ginger: solid orange + white paws
    body: "#e09040", bodyAlt: "#e09040", belly: "#f5e8d0",
    earL: "#d07030", earR: "#d07030",
    messages: ["¡Qué espada tan bonita! ⚔️", "¿Listo para la aventura?", "¡Yo también tengo espada! ⚔️", "¡Muahahaha! ...Miau 😸"],
  },
];

/* ─── Single NPC Cat ─────────────────────────────────── */
function NPCCat({ def }: { def: typeof NPC_DEFS[number] }) {
  const groupRef  = useRef<THREE.Group>(null);
  const headRef   = useRef<THREE.Group>(null);
  const tailARef  = useRef<THREE.Group>(null);
  const [msgIdx,  setMsgIdx]  = useState(0);
  const msgTimer  = useRef(0);
  const blinkTimer= useRef(0);
  const blinking  = useRef(false);
  const blinkY    = useRef(1);
  const leftEyeRef  = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);

  const { body, bodyAlt, belly, earL, earR, messages } = def;
  const PK = "#f0a0a8";
  const NY = "#f0c840";

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;

    // Idle body sway
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.32 + def.pos[0]) * 0.25;
      groupRef.current.position.y = Math.abs(Math.sin(t * 1.2 + def.pos[2])) * 0.04;
    }
    if (headRef.current) {
      headRef.current.rotation.z = Math.sin(t * 0.8 + def.pos[0] * 0.3) * 0.08;
    }
    if (tailARef.current) {
      tailARef.current.rotation.z = Math.sin(t * 2.5 + def.pos[0]) * 0.65;
    }

    // Blink
    blinkTimer.current += delta;
    if (!blinking.current && blinkTimer.current > 4 + Math.sin(t * 0.2) * 1.5) {
      blinking.current = true; blinkTimer.current = 0;
    }
    blinking.current
      ? (blinkY.current = Math.max(0.05, blinkY.current - delta * 15),
         blinkY.current <= 0.05 && (blinking.current = false))
      : (blinkY.current = Math.min(1, blinkY.current + delta * 15));
    leftEyeRef.current  && (leftEyeRef.current.scale.y  = blinkY.current);
    rightEyeRef.current && (rightEyeRef.current.scale.y = blinkY.current);

    // Cycle messages
    msgTimer.current += delta;
    if (msgTimer.current > 4.5) {
      msgTimer.current = 0;
      setMsgIdx(i => (i + 1) % messages.length);
    }
  });

  return (
    <group position={def.pos}>
      <group ref={groupRef}>
        {/* ── Body ── */}
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.88, 0.76, 0.8]} />
          <meshStandardMaterial color={body} roughness={0.85} />
        </mesh>
        {/* belly patch */}
        <mesh position={[0, 0.38, 0.38]}>
          <boxGeometry args={[0.52, 0.5, 0.08]} />
          <meshStandardMaterial color={belly} roughness={0.88} />
        </mesh>
        {/* body alt patch */}
        {body !== bodyAlt && (
          <mesh position={[0.3, 0.5, 0.15]} castShadow>
            <boxGeometry args={[0.28, 0.55, 0.55]} />
            <meshStandardMaterial color={bodyAlt} roughness={0.85} />
          </mesh>
        )}

        {/* ── Head ── */}
        <group ref={headRef} position={[0, 0.98, 0.24]}>
          <mesh castShadow>
            <boxGeometry args={[0.64, 0.58, 0.6]} />
            <meshStandardMaterial color={body} roughness={0.85} />
          </mesh>
          {/* face */}
          <mesh position={[0, -0.02, 0.28]}>
            <boxGeometry args={[0.46, 0.4, 0.06]} />
            <meshStandardMaterial color={belly} roughness={0.88} />
          </mesh>
          {/* ears */}
          <mesh position={[-0.22, 0.42, 0]} castShadow>
            <boxGeometry args={[0.18, 0.2, 0.13]} /><meshStandardMaterial color={earL} roughness={0.85} />
          </mesh>
          <mesh position={[-0.22, 0.43, 0.04]}>
            <boxGeometry args={[0.09, 0.1, 0.065]} /><meshStandardMaterial color={PK} />
          </mesh>
          <mesh position={[0.22, 0.42, 0]} castShadow>
            <boxGeometry args={[0.18, 0.2, 0.13]} /><meshStandardMaterial color={earR} roughness={0.85} />
          </mesh>
          <mesh position={[0.22, 0.43, 0.04]}>
            <boxGeometry args={[0.09, 0.1, 0.065]} /><meshStandardMaterial color={PK} />
          </mesh>
          {/* eyes */}
          <group ref={leftEyeRef} position={[-0.17, 0.08, 0.31]}>
            <mesh><boxGeometry args={[0.16, 0.16, 0.03]} /><meshStandardMaterial color="#fff" /></mesh>
            <mesh position={[0, 0, 0.02]}><boxGeometry args={[0.12, 0.12, 0.03]} /><meshStandardMaterial color={NY} emissive={NY} emissiveIntensity={0.5} /></mesh>
            <mesh position={[0, 0, 0.04]}><boxGeometry args={[0.06, 0.1, 0.03]} /><meshStandardMaterial color="#0a0a0a" /></mesh>
          </group>
          <group ref={rightEyeRef} position={[0.17, 0.08, 0.31]}>
            <mesh><boxGeometry args={[0.16, 0.16, 0.03]} /><meshStandardMaterial color="#fff" /></mesh>
            <mesh position={[0, 0, 0.02]}><boxGeometry args={[0.12, 0.12, 0.03]} /><meshStandardMaterial color={NY} emissive={NY} emissiveIntensity={0.5} /></mesh>
            <mesh position={[0, 0, 0.04]}><boxGeometry args={[0.06, 0.1, 0.03]} /><meshStandardMaterial color="#0a0a0a" /></mesh>
          </group>
          {/* nose */}
          <mesh position={[0, -0.06, 0.32]}>
            <boxGeometry args={[0.06, 0.04, 0.02]} />
            <meshStandardMaterial color="#ff6080" emissive="#ff1050" emissiveIntensity={0.3} />
          </mesh>

          {/* ── Speech bubble via Html ── */}
          <Html
            position={[0, 0.9, 0]}
            center
            distanceFactor={8}
            zIndexRange={[10, 0]}
            style={{ pointerEvents: "none" }}
          >
            <div style={{
              background: "rgba(255,255,255,0.96)",
              border: "2px solid rgba(80,60,20,0.7)",
              borderRadius: "12px",
              padding: "7px 12px",
              fontSize: "13px",
              fontFamily: "Georgia, serif",
              whiteSpace: "nowrap",
              color: "#2a1a08",
              boxShadow: "0 3px 12px rgba(0,0,0,0.35)",
              position: "relative",
              fontWeight: "500",
              maxWidth: "180px",
              textAlign: "center",
              lineHeight: "1.35",
            }}>
              <strong style={{ color: "#c85810", display: "block", fontSize: "11px",
                marginBottom: "2px", letterSpacing: "0.5px" }}>
                {def.name}
              </strong>
              {messages[msgIdx]}
              {/* Triangle tail */}
              <div style={{
                position: "absolute", bottom: "-10px", left: "50%",
                transform: "translateX(-50%)",
                width: 0, height: 0,
                borderLeft: "8px solid transparent",
                borderRight: "8px solid transparent",
                borderTop: "10px solid rgba(255,255,255,0.96)",
                filter: "drop-shadow(0 2px 1px rgba(0,0,0,0.2))",
              }} />
            </div>
          </Html>
        </group>

        {/* ── Legs ── */}
        <mesh position={[-0.3, 0.08, 0.3]} castShadow>
          <boxGeometry args={[0.22, 0.18, 0.22]} /><meshStandardMaterial color={body} roughness={0.85} />
        </mesh>
        <mesh position={[0.3, 0.08, 0.3]} castShadow>
          <boxGeometry args={[0.22, 0.18, 0.22]} /><meshStandardMaterial color={bodyAlt} roughness={0.85} />
        </mesh>
        <mesh position={[-0.3, 0.06, -0.28]} castShadow>
          <boxGeometry args={[0.22, 0.18, 0.22]} /><meshStandardMaterial color={body} roughness={0.85} />
        </mesh>
        <mesh position={[0.3, 0.06, -0.28]} castShadow>
          <boxGeometry args={[0.22, 0.18, 0.22]} /><meshStandardMaterial color={belly} roughness={0.85} />
        </mesh>

        {/* ── Tail ── */}
        <group position={[0.4, 0.44, -0.42]}>
          <group ref={tailARef}>
            <mesh position={[0.07, 0.03, -0.13]} rotation={[0.25,-0.4,0.25]} castShadow>
              <boxGeometry args={[0.16, 0.16, 0.28]} />
              <meshStandardMaterial color={body} roughness={0.85} />
            </mesh>
            <mesh position={[0.16, 0.1, -0.28]} rotation={[0.15,-0.5,0.25]} castShadow>
              <boxGeometry args={[0.14, 0.14, 0.22]} />
              <meshStandardMaterial color={bodyAlt} roughness={0.85} />
            </mesh>
            <mesh position={[0.22, 0.18, -0.4]} castShadow>
              <boxGeometry args={[0.12, 0.12, 0.18]} />
              <meshStandardMaterial color={belly} roughness={0.85} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Shadow disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[0.7, 8]} />
        <meshStandardMaterial color="#000000" transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

export default function NPCCats() {
  return (
    <>
      {NPC_DEFS.map(d => <NPCCat key={d.id} def={d} />)}
    </>
  );
}
