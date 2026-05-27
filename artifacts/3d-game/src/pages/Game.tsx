import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Sky, KeyboardControls } from "@react-three/drei";
import GameWorld from "@/components/game/GameWorld";
import MobileControls from "@/components/game/MobileControls";
import { useMobileControls } from "@/hooks/useMobileControls";
import { ErrorBoundary } from "@/components/game/ErrorBoundary";

const KEY_MAP = [
  { name: "forward", keys: ["ArrowUp", "KeyW"] },
  { name: "backward", keys: ["ArrowDown", "KeyS"] },
  { name: "left", keys: ["ArrowLeft", "KeyA"] },
  { name: "right", keys: ["ArrowRight", "KeyD"] },
];

interface Props {
  onMenu: () => void;
}

export default function Game({ onMenu }: Props) {
  const { joystick, setJoystick } = useMobileControls();

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <ErrorBoundary>
        <KeyboardControls map={KEY_MAP}>
          <Canvas
            camera={{ position: [0, 6, 10], fov: 60, near: 0.1, far: 500 }}
            shadows
            style={{ position: "absolute", inset: 0 }}
            gl={{ antialias: true, failIfMajorPerformanceCaveat: false, powerPreference: "default" }}
          >
            <Suspense fallback={null}>
              <Sky sunPosition={[100, 50, 100]} />
              <GameWorld joystick={joystick} />
            </Suspense>
          </Canvas>
        </KeyboardControls>
      </ErrorBoundary>

      <MobileControls onJoystick={setJoystick} />

      <button
        onClick={onMenu}
        style={{
          position: "absolute",
          top: "16px",
          left: "16px",
          padding: "10px 20px",
          background: "rgba(0,0,0,0.6)",
          color: "#fff",
          border: "1px solid rgba(255,255,255,0.3)",
          borderRadius: "12px",
          cursor: "pointer",
          fontFamily: "Georgia, serif",
          fontSize: "14px",
          backdropFilter: "blur(4px)",
          zIndex: 20,
          touchAction: "manipulation"
        }}
      >
        ← Menú
      </button>
    </div>
  );
}
