import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Sky, KeyboardControls } from "@react-three/drei";
import GameWorld from "@/components/game/GameWorld";
import MobileControls from "@/components/game/MobileControls";
import { useMobileControls } from "@/hooks/useMobileControls";
import { ErrorBoundary } from "@/components/game/ErrorBoundary";

const KEY_MAP = [
  { name: "forward",  keys: ["ArrowUp",    "KeyW"] },
  { name: "backward", keys: ["ArrowDown",  "KeyS"] },
  { name: "left",     keys: ["ArrowLeft",  "KeyA"] },
  { name: "right",    keys: ["ArrowRight", "KeyD"] },
  { name: "jump",     keys: ["Space"] },
];

interface Props { onMenu: () => void; }

export default function Game({ onMenu }: Props) {
  const { joystick, setJoystick, jumpPressedRef, attackPressedRef, onJump, onAttack } =
    useMobileControls();

  // ── Map title intro overlay ──────────────────────────
  const [phase, setPhase]     = useState<"in" | "hold" | "out" | "done">("in");
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    // Fade in
    const t1 = setTimeout(() => setOpacity(1), 40);
    // Hold
    const t2 = setTimeout(() => setPhase("out"), 2200);
    // Fade out
    const t3 = setTimeout(() => setOpacity(0), 2300);
    // Remove
    const t4 = setTimeout(() => setPhase("done"), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <ErrorBoundary>
        <KeyboardControls map={KEY_MAP}>
          <Canvas
            camera={{ position: [0, 6, 10], fov: 60, near: 0.1, far: 500 }}
            shadows
            style={{ position: "absolute", inset: 0, touchAction: "none" }}
            gl={{ antialias: true, failIfMajorPerformanceCaveat: false, powerPreference: "default" }}
          >
            <Suspense fallback={null}>
              <Sky sunPosition={[100, 50, 100]} />
              <GameWorld
                joystick={joystick}
                jumpPressedRef={jumpPressedRef}
                attackPressedRef={attackPressedRef}
              />
            </Suspense>
          </Canvas>
        </KeyboardControls>
      </ErrorBoundary>

      <MobileControls
        onJoystick={setJoystick}
        onJump={onJump}
        onAttack={onAttack}
      />

      {/* Back button */}
      <button
        onClick={onMenu}
        style={{
          position: "absolute", top: "16px", left: "16px",
          padding: "10px 20px",
          background: "rgba(0,0,0,0.55)", color: "#fff",
          border: "1px solid rgba(255,255,255,0.22)", borderRadius: "12px",
          cursor: "pointer", fontFamily: "Georgia,serif", fontSize: "14px",
          backdropFilter: "blur(6px)", zIndex: 20, touchAction: "manipulation",
          WebkitTapHighlightColor: "transparent",
          boxShadow: "0 2px 12px rgba(0,0,0,0.35)",
        }}
      >
        ← Menú
      </button>

      {/* ── Map title intro overlay ── */}
      {phase !== "done" && (
        <div style={{
          position: "absolute", inset: 0, zIndex: 40,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          pointerEvents: "none",
          opacity,
          transition: "opacity 0.7s ease",
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 60%, transparent 100%)",
        }}>
          <div style={{
            textAlign: "center",
            fontFamily: "Georgia, serif",
          }}>
            <p style={{
              margin: 0, marginBottom: "8px",
              color: "rgba(255,210,100,0.75)",
              fontSize: "clamp(11px,2.5vw,15px)",
              letterSpacing: "5px",
              textTransform: "uppercase",
            }}>
              Bienvenido a
            </p>
            <h1 style={{
              margin: 0,
              fontSize: "clamp(28px,7vw,52px)",
              color: "#ffffff",
              textShadow: "0 0 40px rgba(255,160,0,0.9), 0 0 80px rgba(255,80,0,0.5)",
              letterSpacing: "4px",
              fontWeight: "bold",
              lineHeight: 1.2,
            }}>
              THE KITTEN HILL
            </h1>
            <div style={{
              marginTop: "12px",
              height: "2px",
              width: "clamp(120px,30vw,200px)",
              background: "linear-gradient(90deg, transparent, #ff8c00, transparent)",
              margin: "12px auto 0",
            }} />
            <p style={{
              margin: "10px 0 0",
              color: "rgba(255,220,160,0.65)",
              fontSize: "clamp(11px,2.5vw,14px)",
              letterSpacing: "2px",
            }}>
              Cat Calico Adventure
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
