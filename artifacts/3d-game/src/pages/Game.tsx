import { Suspense } from "react";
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

      <button
        onClick={onMenu}
        style={{
          position: "absolute", top: "16px", left: "16px",
          padding: "10px 20px",
          background: "rgba(0,0,0,0.6)", color: "#fff",
          border: "1px solid rgba(255,255,255,0.3)", borderRadius: "12px",
          cursor: "pointer", fontFamily: "Georgia,serif", fontSize: "14px",
          backdropFilter: "blur(4px)", zIndex: 20, touchAction: "manipulation",
          WebkitTapHighlightColor: "transparent",
        }}
      >
        ← Menú
      </button>

      {/* Controls hint (desktop) */}
      <div style={{
        position: "absolute", top: "16px", right: "16px",
        background: "rgba(0,0,0,0.45)", color: "rgba(255,255,255,0.55)",
        borderRadius: "10px", padding: "8px 14px",
        fontSize: "11px", fontFamily: "system-ui,sans-serif",
        backdropFilter: "blur(4px)", zIndex: 20, lineHeight: 1.6,
        display: "none",
      }}
        className="desktop-hint"
      >
        WASD / ← → ↑ ↓ mover<br />
        Espacio saltar
      </div>
    </div>
  );
}
